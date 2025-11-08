import { CollaborativeApi } from '@/collaborative/api/collaborative-api';
import { AlertInfo } from '@/collaborative/models/alert.model';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AlertStore } from '@shared/stores/alert-store';
import {
  ArrowRight,
  CircleCheck,
  EyeOff,
  Flag,
  Image,
  LucideAngularModule,
  MapPin,
  MessageCircle,
  TriangleAlert,
} from 'lucide-angular';

@Component({
  selector: 'collaborative-alerts-preview',
  imports: [CommonModule, LucideAngularModule, RouterModule],
  templateUrl: './alerts-preview.html',
  styles: ``,
})
export class AlertsPreview {
  private readonly alertApi = inject(CollaborativeApi);
  private readonly alertStore = inject(AlertStore);

  readonly Alert = TriangleAlert;
  readonly Message = MessageCircle;
  readonly MapPin = MapPin;
  readonly Image = Image;
  readonly ArrowRight = ArrowRight;

  readonly disasterId = input.required<string>();
  readonly maxAlerts = input(3);

  alerts: AlertInfo[] = [];

  constructor() {
    effect(() => {
      this.alertApi.getAlerts(this.disasterId()).subscribe({
        next: (alerts) => {
          this.alerts = alerts;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.alertStore.addAlert({
            type: 'error',
            message: 'Error al obtener las alertas',
          });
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
}
