import { Earthquake as EarthquakeModel } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { Activity, Gauge, Layers, LucideAngularModule, MapPin, Repeat } from 'lucide-angular';

const labels = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

@Component({
  selector: 'detailed-earthquake',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './earthquake.html',
  styles: ``,
})
export class Earthquake {
  readonly details = input.required<EarthquakeModel['details']>();

  readonly Gauge = Gauge;
  readonly Depth = Layers;
  readonly MapPin = MapPin;
  readonly Intense = Activity;
  readonly Repeat = Repeat;

  perceivedIntensityToLabel(intensity: number): string {
    return labels[intensity - 1];
  }
}
