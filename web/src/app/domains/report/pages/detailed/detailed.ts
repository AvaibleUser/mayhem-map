import { AlertsPreview } from '@/collaborative/components/alerts-preview/alerts-preview';
import { EventPreview } from '@/follow-up/components/event-preview/event-preview';
import { ReportApi } from '@/report/api/report-api';
import { AffectedPeople } from '@/report/components/affected-people/affected-people';
import { Earthquake } from '@/report/components/detailed/earthquake/earthquake';
import { Famine } from '@/report/components/detailed/famine/famine';
import { Flood } from '@/report/components/detailed/flood/flood';
import { ForestFire } from '@/report/components/detailed/forest-fire/forest-fire';
import { Genocide } from '@/report/components/detailed/genocide/genocide';
import { HumanRightsViolation } from '@/report/components/detailed/human-rights-violation/human-rights-violation';
import { War } from '@/report/components/detailed/war/war';
import { ImagesCarousel } from '@/report/components/images-carousel/images-carousel';
import { Location } from '@/report/components/location/location';
import { BaseDisaster, Status, Subtype, Type } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AlertStore } from '@shared/stores/alert-store';
import { AuthStore } from '@shared/stores/auth-store';
import {
  Calendar,
  CalendarCheck,
  Flame,
  HandFist,
  HeartHandshake,
  ImagePlus,
  LucideAngularModule,
  LucideIconData,
  MapPinPen,
  Mountain,
  Pencil,
  Skull,
  Swords,
  TriangleAlert,
  UserPlus,
  Waves,
  WheatOff,
} from 'lucide-angular';

@Component({
  selector: 'report-detailed',
  imports: [
    CommonModule,
    LucideAngularModule,
    Location,
    AffectedPeople,
    ImagesCarousel,
    EventPreview,
    AlertsPreview,
    RouterModule,
  ],
  templateUrl: './detailed.html',
  styles: ``,
})
export class Detailed {
  private readonly disasterApi = inject(ReportApi);
  private readonly alertStore = inject(AlertStore);
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  readonly Calendar = Calendar;
  readonly Help = HeartHandshake;
  readonly End = CalendarCheck;
  readonly Edit = Pencil;
  readonly AddPeople = UserPlus;
  readonly AddImage = ImagePlus;
  readonly ChangeLocation = MapPinPen;

  disaster?: BaseDisaster;
  admin = ['ADMIN'].includes(this.authStore.session.role());
  creator = ['ADMIN', 'JOURNALIST'].includes(this.authStore.session.role());

  constructor() {
    effect(() => {
      this.disasterApi.getDisaster(this.id()).subscribe({
        next: (disaster) => {
          this.disaster = disaster;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.alertStore.addAlert({
            type: 'error',
            message: 'Error al obtener el desastre',
          });
          this.router.navigate(['/disasters']);
        },
      });
    });
  }

  finish() {
    this.alertStore.addAlert({
      message: 'Estas seguro de terminar el desastre?',
      type: 'error',
      accept: () => {
        this.disasterApi.finishDisaster(this.id()).subscribe({
          next: () => {
            this.alertStore.addAlert({
              message: 'Desastre terminado correctamente',
              type: 'success',
            });
          },
          error: (error: HttpErrorResponse) => {
            console.error(error);
            this.alertStore.addAlert({
              type: 'error',
              message: 'Error al terminar el desastre',
            });
          },
        });
      },
    });
  }

  getDisasterIcon(subtype: Subtype): LucideIconData {
    const iconMap: Record<Subtype, LucideIconData> = {
      EARTHQUAKE: Mountain,
      FLOOD: Waves,
      FOREST_FIRE: Flame,
      WAR: Swords,
      GENOCIDE: Skull,
      HUMAN_RIGHTS_VIOLATION: HandFist,
      FAMINE: WheatOff,
    };
    return iconMap[subtype] || TriangleAlert;
  }

  getStatus(status: Status): string {
    switch (status) {
      case 'ACTIVE':
        return 'Activo';
      case 'MONITORING':
        return 'En seguimiento';
      case 'FINISHED':
        return 'Terminado';
    }
  }

  getType(type: Type): string {
    switch (type) {
      case 'NATURAL':
        return 'Desastre natural';
      case 'HUMAN':
        return 'Desastre humano';
      default:
        return 'Desastre indeterminado';
    }
  }

  getSubtype(subtype: Subtype): string {
    switch (subtype) {
      case 'FLOOD':
        return 'Inundación';
      case 'EARTHQUAKE':
        return 'Terremoto';
      case 'FOREST_FIRE':
        return 'Incendio forestal';
      case 'WAR':
        return 'Guerra';
      case 'GENOCIDE':
        return 'Genocidio';
      case 'HUMAN_RIGHTS_VIOLATION':
        return 'Violación de derechos humanos';
      case 'FAMINE':
        return 'Hambruna';
      default:
        return 'Desastre';
    }
  }

  getDetailsComponent(subtype: Subtype) {
    switch (subtype) {
      case 'EARTHQUAKE':
        return Earthquake;
      case 'FLOOD':
        return Flood;
      case 'FOREST_FIRE':
        return ForestFire;
      case 'WAR':
        return War;
      case 'GENOCIDE':
        return Genocide;
      case 'HUMAN_RIGHTS_VIOLATION':
        return HumanRightsViolation;
      case 'FAMINE':
        return Famine;
      default:
        throw new Error('Desastre no soportado');
    }
  }
}
