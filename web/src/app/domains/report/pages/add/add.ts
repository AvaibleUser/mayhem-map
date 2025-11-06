import { DisasterApi } from '@/report/api/report-api';
import { AddDisaster } from '@/report/models/disaster.model';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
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

  readonly id = input<string>();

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
    effect(() => {
      const id = this.id();
      if (!id) {
        return;
      }
      this.disasterApi.getDisaster(id).subscribe({
        next: (disaster) => {
          this.addForm.reset();
          this.addForm.patchValue(disaster);
          this.addForm.valueChanges.subscribe(() => {
            if (!this.addForm.dirty) {
              this.addForm
                .get('details')
                ?.patchValue(disaster.details as never, { emitEvent: false });
            }
          });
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
    const id = this.id();
    const action = id
      ? this.disasterApi.updateDisaster(id, disaster)
      : this.disasterApi.createDisaster(disaster);
    action.subscribe({
      next: (newDisaster) => {
        this.alertStore.addAlert({
          message: this.id()
            ? 'Alerta de desastre actualizada correctamente'
            : 'Alerta de desastre creada correctamente',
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
