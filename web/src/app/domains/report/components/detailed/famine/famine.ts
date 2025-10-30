import { Famine as FamineModel } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { Baby, CircleAlert, LucideAngularModule, Skull, TrendingDown, Wheat } from 'lucide-angular';

@Component({
  selector: 'detailed-famine',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './famine.html',
  styles: ``,
})
export class Famine {
  readonly details = input.required<FamineModel['details']>();

  readonly Wheat = Wheat;
  readonly Baby = Baby;
  readonly Skull = Skull;
  readonly Alert = CircleAlert;
  readonly TrendingDown = TrendingDown;
}
