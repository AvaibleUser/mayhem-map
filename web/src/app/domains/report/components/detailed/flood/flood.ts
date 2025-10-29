import { Flood as FloodModel } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import {
  Building,
  Clock,
  House,
  LucideAngularModule,
  Map,
  PiggyBank,
  Sprout,
  TriangleAlert,
  Waves,
} from 'lucide-angular';

@Component({
  selector: 'detailed-flood',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './flood.html',
  styles: ``,
})
export class Flood {
  readonly details = input.required<FloodModel['details']>();

  readonly Water = Waves;
  readonly Map = Map;
  readonly Clock = Clock;
  readonly Plant = Sprout;
  readonly Animal = PiggyBank;
  readonly Building = Building;
  readonly Home = House;
  readonly TriangleAlert = TriangleAlert;
}
