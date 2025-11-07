import { DisasterApi } from '@/report/api/report-api';
import { AddAffectedPeople, BaseDisaster } from '@/report/models/disaster.model';
import { victimsSchema } from '@/report/pages/victims/victims.schema';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Group } from '@shared/components/field/group/group';
import { AlertStore } from '@shared/stores/alert-store';

type LatestAffected = Required<BaseDisaster>['affectedPeople'][number];

@Component({
  selector: 'report-victims',
  imports: [ReactiveFormsModule, Group],
  templateUrl: './victims.html',
  styles: ``,
})
export class Victims {
  private readonly formBuilder = inject(FormBuilder);
  private readonly disasterApi = inject(DisasterApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  readonly victimsSchema = victimsSchema;
  readonly victimsForm = this.formBuilder.group({});

  waiting = false;
  name?: string;

  constructor() {
    effect(() => {
      this.disasterApi.getDisaster(this.id()).subscribe({
        next: (disaster) => {
          this.name = disaster.name;
          const people = disaster.affectedPeople;
          if (!people || people.length === 0) {
            return;
          }
          const last = people[people.length - 1];
          this.victimsForm.patchValue(last);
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

  addVictims() {
    this.waiting = true;
    if (this.victimsForm.invalid) {
      this.alertStore.addAlert({
        message: 'Revisa los campos inválidos',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    const victims = this.victimsForm.getRawValue() as AddAffectedPeople;
    victims.total = victims.dead + victims.injured + victims.displaced + victims.missing;

    this.disasterApi.addAffectedPeople(this.id(), victims).subscribe({
      next: () => {
        this.alertStore.addAlert({
          message: 'Victimas agregadas correctamente',
          type: 'success',
        });
        this.waiting = false;
        this.router.navigate(['/disasters', this.id()]);
      },
      error: (error) => {
        console.error(error);
        this.alertStore.addAlert({
          message: error.error.message,
          type: 'error',
        });
        this.waiting = false;
      },
    });
  }
}
