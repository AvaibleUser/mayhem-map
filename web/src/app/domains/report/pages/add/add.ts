import { DisasterApi } from '@/report/api/report-api';
import { AddDisaster } from '@/report/models/disaster.model';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Group } from '@shared/components/field/group/group';
import { GroupFieldConfig, SelectFieldConfig } from '@shared/models/field.model';
import { AlertStore } from '@shared/stores/alert-store';
import { map } from 'rxjs';
import { addSchema } from './add.schema';

@Component({
  selector: 'report-add',
  imports: [ReactiveFormsModule, Group],
  templateUrl: './add.html',
  styles: ``,
})
export class Add {
  private readonly formBuilder = inject(FormBuilder);
  private readonly disasterApi = inject(DisasterApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);

  readonly addSchema: typeof addSchema;
  readonly addForm = this.formBuilder.group({});

  waiting = false;

  constructor() {
    this.addSchema = addSchema;
    const earthquake = this.addSchema.fields.find(
      ({ key, dependsOn }) => key === 'details' && dependsOn?.value === 'EARTHQUAKE',
    ) as GroupFieldConfig;
    const aftershockOf = earthquake.fields.find(
      ({ key }) => key === 'aftershockOf',
    ) as SelectFieldConfig;
    aftershockOf.options = this.disasterApi.getEarthquakes().pipe(
      map((earthquakes) =>
        earthquakes.map(({ _id, name, startDate }) => ({
          value: _id,
          label: name || `Terremoto de ${startDate}`,
        })),
      ),
    );
  }

  addDisaster() {
    this.waiting = true;
    if (this.addForm.invalid) {
      this.alertStore.addAlert({
        message: 'Revisa los campos inválidos',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    const disaster = this.addForm.getRawValue() as AddDisaster;
    this.disasterApi.createDisaster(disaster).subscribe({
      next: (newDisaster) => {
        this.alertStore.addAlert({
          message: 'Alerta de desastre creada correctamente',
          type: 'success',
        });
        this.waiting = false;
        this.router.navigate(['/disasters', newDisaster._id]);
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
