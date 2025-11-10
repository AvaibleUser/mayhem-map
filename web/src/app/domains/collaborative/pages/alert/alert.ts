import { CollaborativeApi } from '@/collaborative/api/collaborative-api';
import { AlertInfo } from '@/collaborative/models/alert.model';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Map } from '@shared/components/map/map';
import { AlertStore } from '@shared/stores/alert-store';
import { AuthStore } from '@shared/stores/auth-store';
import {
  ArrowLeft,
  CircleCheck,
  EyeOff,
  Flag,
  Funnel,
  GitBranchPlus,
  Image,
  LucideAngularModule,
  MapPin,
  ShieldCheck,
  Trash2,
  TriangleAlert,
} from 'lucide-angular';

@Component({
  selector: 'collaborative-alert',
  imports: [CommonModule, LucideAngularModule, RouterModule, Map],
  templateUrl: './alert.html',
  styles: ``,
})
export class Alert {
  private readonly authStore = inject(AuthStore);
  private readonly alertApi = inject(CollaborativeApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);

  readonly ArrowLeft = ArrowLeft;
  readonly Add = GitBranchPlus;
  readonly Verify = ShieldCheck;
  readonly Delete = Trash2;
  readonly Alert = TriangleAlert;
  readonly Filter = Funnel;
  readonly MapPin = MapPin;
  readonly Image = Image;
  readonly Check = CircleCheck;
  readonly Sensible = EyeOff;
  readonly Inappropriate = Flag;

  readonly disasterId = input.required<string>();
  readonly waiting = signal(false);

  alerts: AlertInfo[] = [];
  creator = ['ADMIN', 'JOURNALIST'].includes(this.authStore.session.role());

  constructor() {
    effect(() => {
      this.waiting.set(true);
      this.alertApi.getAlerts(this.disasterId()).subscribe({
        next: (alerts) => {
          this.alerts = alerts;
          this.waiting.set(false);
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.alertStore.addAlert({
            type: 'error',
            message: 'Error al obtener las alertas',
          });
          this.waiting.set(false);
          this.router.navigate(['/disasters']);
        },
      });
    });
  }

  getStatusBadges(status: AlertInfo['status']): any[] {
    const badges = [];

    if (status.verified) {
      badges.push({
        type: 'verified',
        icon: CircleCheck,
        text: 'Verificado',
      });
    }

    if (status.sensitive) {
      badges.push({
        type: 'sensitive',
        icon: EyeOff,
        text: 'Contenido sensible',
      });
    }

    if (status.inappropriate) {
      badges.push({
        type: 'inappropriate',
        icon: Flag,
        text: 'Inapropiado',
      });
    }

    return badges;
  }

  filterAlerts(status: string): AlertInfo[] {
    switch (status) {
      case 'verified':
        return this.alerts.filter((alert) => alert.status.verified);
      case 'sensitive':
        return this.alerts.filter((alert) => alert.status.sensitive);
      case 'inappropriate':
        return this.alerts.filter((alert) => alert.status.inappropriate);
      case 'pending':
        return this.alerts.filter((alert) => !alert.status.verified && !alert.status.inappropriate);
      default:
        return this.alerts;
    }
  }

  verifyAlert(id: string) {
    this.alertStore.addAlert({
      message: 'Estas seguro de verificar la alerta?',
      type: 'success',
      accept: () => {
        this.waiting.set(true);
        this.alertApi.verifyAlert(this.disasterId(), id).subscribe({
          next: () => {
            this.alertStore.addAlert({
              message: 'Alerta verificada correctamente',
              type: 'success',
            });
            this.waiting.set(false);
          },
          error: (error: HttpErrorResponse) => {
            console.error(error);
            this.alertStore.addAlert({
              type: 'error',
              message: 'Error al verificar la alerta',
            });
            this.waiting.set(false);
          },
        });
      },
    });
  }

  removeAlert(id: string) {
    this.alertStore.addAlert({
      message: 'Estas seguro de eliminar la alerta?',
      type: 'error',
      accept: () => {
        this.waiting.set(true);
        this.alertApi.deleteAlert(this.disasterId(), id).subscribe({
          next: () => {
            this.alertStore.addAlert({
              message: 'Alerta eliminada correctamente',
              type: 'success',
            });
            this.waiting.set(false);
          },
          error: (error: HttpErrorResponse) => {
            console.error(error);
            this.alertStore.addAlert({
              type: 'error',
              message: 'Error al eliminar la alerta',
            });
            this.waiting.set(false);
          },
        });
      },
    });
  }
}
