import { GeneralDisaster, Status, Subtype, Type } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  Calendar,
  Flame,
  HandFist,
  HeartHandshake,
  LucideAngularModule,
  LucideIconData,
  MapPin,
  Mountain,
  Skull,
  Swords,
  TriangleAlert,
  Waves,
  WheatOff,
} from 'lucide-angular';

@Component({
  selector: 'report-disaster-card',
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './disaster-card.html',
  styles: ``,
})
export class DisasterCard {
  readonly $disaster = input.required<GeneralDisaster>({ alias: 'data' });

  readonly MapPin = MapPin;
  readonly Calendar = Calendar;
  readonly Help = HeartHandshake;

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
}
