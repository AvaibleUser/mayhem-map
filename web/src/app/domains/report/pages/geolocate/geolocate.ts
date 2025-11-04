import { DisasterApi } from '@/report/api/report-api';
import { Location } from '@/report/models/disaster.model';
import { geolocateSchema } from '@/report/pages/geolocate/geolocate.schema';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Group } from '@shared/components/field/group/group';
import { AlertStore } from '@shared/stores/alert-store';

@Component({
  selector: 'report-geolocate',
  imports: [ReactiveFormsModule, Group],
  templateUrl: './geolocate.html',
  styles: ``,
})
export class Geolocate {
  private readonly formBuilder = inject(FormBuilder);
  private readonly disasterApi = inject(DisasterApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  readonly geolocateSchema = geolocateSchema;
  readonly geolocateForm = this.formBuilder.group({});

  waiting = false;
  name?: string;

  constructor() {
    effect(() => {
      this.disasterApi.getDisaster(this.id()).subscribe({
        next: (disaster) => {
          this.name = disaster.name;
          this.geolocateForm.patchValue(disaster.location as any);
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

  addLocation() {
    console.log(this.geolocateForm.getRawValue());
    this.waiting = true;
    if (this.geolocateForm.invalid) {
      this.alertStore.addAlert({
        message: 'Revisa los campos inválidos',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    const location = this.geolocateForm.getRawValue() as Location;
    this.disasterApi.updateLocation(this.id(), location).subscribe({
      next: () => {
        this.alertStore.addAlert({
          message: 'Ubicación agregada correctamente',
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
