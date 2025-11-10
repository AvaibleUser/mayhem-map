import { FollowUpApi } from '@/follow-up/api/follow-up-api';
import { EventInfo, EventSeverity, EventType } from '@/follow-up/models/event.model';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Map } from '@shared/components/map/map';
import { AlertStore } from '@shared/stores/alert-store';
import { AuthStore } from '@shared/stores/auth-store';
import {
  ArrowLeft,
  Calendar,
  Clock,
  ClockPlus,
  Image,
  ImagePlus,
  LucideAngularModule,
  LucideIconData,
  MapPin,
  Package,
  Pencil,
  Search,
  Trash2,
  TriangleAlert,
  Users,
} from 'lucide-angular';

const severities: Record<EventSeverity, string> = {
  LOW: 'Baja',
  MEDIUM: 'Media',
  HIGH: 'Alta',
  CRITICAL: 'Crítica',
} as const;

const typesIcons: Record<EventType, LucideIconData> = {
  UPDATE: Clock,
  INCIDENT: TriangleAlert,
  RESPONSE: Users,
  INVESTIGATION: Search,
  AID_RECEIVED: Package,
} as const;

const types: Record<EventType, string> = {
  UPDATE: 'Actualización',
  INCIDENT: 'Incidente',
  RESPONSE: 'Respuesta',
  INVESTIGATION: 'Investigación',
  AID_RECEIVED: 'Ayuda Recibida',
} as const;

@Component({
  selector: 'follow-up-event',
  imports: [CommonModule, LucideAngularModule, RouterModule, Map],
  templateUrl: './event.html',
  styles: ``,
})
export class Event {
  private readonly authStore = inject(AuthStore);
  private readonly eventApi = inject(FollowUpApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);

  readonly ArrowLeft = ArrowLeft;
  readonly Calendar = Calendar;
  readonly Add = ClockPlus;
  readonly Edit = Pencil;
  readonly AddImage = ImagePlus;
  readonly Delete = Trash2;
  readonly Search = Search;
  readonly Image = Image;
  readonly Users = Users;
  readonly MapPin = MapPin;

  readonly disasterId = input.required<string>();
  readonly waiting = signal(false);

  events: EventInfo[] = [];
  creator = ['ADMIN', 'JOURNALIST'].includes(this.authStore.session.role());

  constructor() {
    effect(() => {
      this.waiting.set(true);
      this.eventApi.getEvents(this.disasterId()).subscribe({
        next: (events) => {
          this.events = events;
          this.waiting.set(false);
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.alertStore.addAlert({
            type: 'error',
            message: 'Error al obtener los eventos',
          });
          this.waiting.set(false);
          this.router.navigate(['/disasters']);
        },
      });
    });
  }

  getTypeIcon(type: EventType): LucideIconData {
    return typesIcons[type] || Calendar;
  }

  getTypeText(type: EventType): string {
    return types[type] || type;
  }

  getSeverityText(severity: EventSeverity): string {
    return severities[severity] || severity;
  }

  getAffectedPeopleCount(affectedPeople?: any): string {
    if (!affectedPeople) return '';

    const total =
      (affectedPeople.dead || 0) + (affectedPeople.injured || 0) + (affectedPeople.displaced || 0);
    return total > 0 ? `${total} personas` : '';
  }

  removeEvent(id: string) {
    this.alertStore.addAlert({
      message: 'Estas seguro de eliminar el evento?',
      type: 'error',
      accept: () => {
        this.waiting.set(true);
        this.eventApi.deleteEvent(this.disasterId(), id).subscribe({
          next: () => {
            this.alertStore.addAlert({
              message: 'Evento eliminado correctamente',
              type: 'success',
            });
            this.waiting.set(false);
          },
          error: (error: HttpErrorResponse) => {
            console.error(error);
            this.alertStore.addAlert({
              type: 'error',
              message: 'Error al eliminar el evento',
            });
            this.waiting.set(false);
          },
        });
      },
    });
  }

  removeImage(id: string, index: number) {
    this.alertStore.addAlert({
      message: 'Estas seguro de eliminar la imagen?',
      type: 'error',
      accept: () => {
        this.waiting.set(true);
        this.eventApi.deleteImage(this.disasterId(), id, index).subscribe({
          next: () => {
            this.alertStore.addAlert({
              message: 'Imagen eliminada correctamente',
              type: 'success',
            });
            this.waiting.set(false);
          },
          error: (error: HttpErrorResponse) => {
            console.error(error);
            this.alertStore.addAlert({
              message: error.error.message,
              type: 'error',
            });
            this.waiting.set(false);
          },
        });
      },
    });
  }
}
