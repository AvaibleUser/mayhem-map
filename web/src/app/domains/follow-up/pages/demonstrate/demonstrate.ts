import { FollowUpApi } from '@/follow-up/api/follow-up-api';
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
  private readonly eventsApi = inject(FollowUpApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);

  readonly disasterId = input.required<string>();
  readonly id = input.required<string>();

  readonly demonstrateSchema = demonstrateSchema;
  readonly demonstrateForm = this.formBuilder.group({});

  waiting = false;
  title?: string;

  constructor() {
    effect(() => {
      this.eventsApi.getEvent(this.disasterId(), this.id()).subscribe({
        next: (event) => {
          this.title = event.title;
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.alertStore.addAlert({
            type: 'error',
            message: 'Error al obtener el evento',
          });
          this.router.navigate(['/disasters', this.disasterId(), 'events']);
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

    this.eventsApi.addImage(this.disasterId(), this.id(), imageData).subscribe({
      next: () => {
        this.alertStore.addAlert({
          message: 'Imagen agregada correctamente',
          type: 'success',
        });
        this.waiting = false;
        this.router.navigate(['/disasters', this.disasterId(), 'events']);
      },
      error: (error: HttpErrorResponse) => {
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
