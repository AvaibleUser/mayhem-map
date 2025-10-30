import { War as WarModel } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { Bomb, Calendar, LucideAngularModule, Swords, Users } from 'lucide-angular';

@Component({
  selector: 'detailed-war',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './war.html',
  styles: ``,
})
export class War {
  readonly details = input.required<WarModel['details']>();

  readonly Swords = Swords;
  readonly Calendar = Calendar;
  readonly Bomb = Bomb;
  readonly Users = Users;

  getArmament(): string[] {
    return this.details().armamentUsed.sort((a, b) => a.length - b.length);
  }
}
