import { BaseDisaster } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, effect, input } from '@angular/core';
import { LucideAngularModule, Users } from 'lucide-angular';

type Affected = NonNullable<BaseDisaster['affectedPeople']>;

type LatestAffected = Required<BaseDisaster>['affectedPeople'][0];

@Component({
  selector: 'report-affected-people',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './affected-people.html',
  styles: ``,
})
export class AffectedPeople {
  readonly $affectedPeople = input.required<Affected>({ alias: 'affectedPeople' });

  readonly Users = Users;

  latestAffected?: LatestAffected;

  constructor() {
    effect(() => {
      this.latestAffected = this.$affectedPeople()[this.$affectedPeople().length - 1];
    });
  }
}
