import { Cause, ForestFire as ForestFireModel } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import {
  CircleAlert,
  CloudSun,
  Droplets,
  Flame,
  Gauge,
  LucideAngularModule,
  Thermometer,
  Trees,
  Truck,
  Wind,
} from 'lucide-angular';

const causes: Record<Cause, string> = {
  NATURAL: 'Natural',
  HUMAN: 'Humano',
  UNDETERMINED: 'Por determinar',
};

@Component({
  selector: 'detailed-forest-fire',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './forest-fire.html',
  styles: ``,
})
export class ForestFire {
  readonly details = input.required<ForestFireModel['details']>();

  readonly Fire = Flame;
  readonly Trees = Trees;
  readonly Alert = CircleAlert;
  readonly Wind = Wind;
  readonly Help = Truck;
  readonly Weather = CloudSun;
  readonly Temperature = Thermometer;
  readonly Humidity = Droplets;
  readonly Gauge = Gauge;

  getCauseText(cause: Cause): string {
    return causes[cause] || cause;
  }
}
