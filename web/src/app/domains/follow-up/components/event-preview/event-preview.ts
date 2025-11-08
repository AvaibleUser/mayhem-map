import { FollowUpApi } from '@/follow-up/api/follow-up-api';
import { EventInfo, EventSeverity, EventType } from '@/follow-up/models/event.model';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AlertStore } from '@shared/stores/alert-store';
import {
  ArrowRight,
  Calendar,
  Clock,
  Download,
  Funnel,
  Image,
  LucideAngularModule,
  LucideIconData,
  Package,
  Search,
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
  selector: 'follow-up-event-preview',
  imports: [CommonModule, LucideAngularModule, RouterModule],
  templateUrl: './event-preview.html',
  styles: ``,
})
export class EventPreview {
  private readonly eventApi = inject(FollowUpApi);
  private readonly alertStore = inject(AlertStore);

  readonly ArrowRight = ArrowRight;
  readonly Calendar = Calendar;
  readonly Filter = Funnel;
  readonly Search = Search;
  readonly Download = Download;
  readonly Image = Image;
  readonly Users = Users;
  readonly Clock = Clock;

  readonly disasterId = input.required<string>();
  readonly maxEvents = input(3);

  events: EventInfo[] = [];

  constructor() {
    effect(() => {
      this.eventApi.getEvents(this.disasterId()).subscribe({
        next: (events) => {
          this.events = events;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.alertStore.addAlert({
            type: 'error',
            message: 'Error al obtener los eventos',
          });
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

  getAffectedPeopleSummary(affectedPeople?: any): string {
    if (!affectedPeople) return '';

    const parts = [];
    if (affectedPeople.dead) parts.push(`${affectedPeople.dead} fallecidos`);
    if (affectedPeople.injured) parts.push(`${affectedPeople.injured} heridos`);
    if (affectedPeople.displaced) parts.push(`${affectedPeople.displaced} desplazados`);

    return parts.join(', ');
  }
}
