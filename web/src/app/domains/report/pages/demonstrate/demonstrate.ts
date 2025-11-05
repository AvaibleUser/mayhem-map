import { DisasterApi } from '@/report/api/report-api';
import { AddImage } from '@/report/models/disaster.model';
import { demonstrateSchema } from '@/report/pages/demonstrate/demonstrate.schema';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Group } from '@shared/components/field/group/group';
import { AlertStore } from '@shared/stores/alert-store';

@Component({
  selector: 'report-demonstrate',
  imports: [ReactiveFormsModule, Group],
  templateUrl: './demonstrate.html',
  styles: ``,
})
export class Demonstrate {
  private readonly formBuilder = inject(FormBuilder);
  private readonly disasterApi = inject(DisasterApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  readonly demonstrateSchema = demonstrateSchema;
  readonly demonstrateForm = this.formBuilder.group({});

  waiting = false;
  name?: string;

  constructor() {
    effect(() => {
      this.disasterApi.getDisaster(this.id()).subscribe({
        next: (disaster) => {
          this.name = disaster.name;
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

  addImage() {
    this.waiting = true;
    if (this.demonstrateForm.invalid) {
      this.alertStore.addAlert({
        message: 'Revisa los campos inválidos',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    const image = this.demonstrateForm.getRawValue() as AddImage;
    const imageData = new FormData();
    imageData.append('file', image.file);
    imageData.append('caption', image.caption);

    this.disasterApi.addImage(this.id(), imageData).subscribe({
      next: () => {
        this.alertStore.addAlert({
          message: 'Imagen agregada correctamente',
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
