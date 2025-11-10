import { CollaborativeApi } from '@/collaborative/api/collaborative-api';
import { AddAlert } from '@/collaborative/models/alert.model';
import { addSchema } from '@/collaborative/pages/add/add.schema';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Group } from '@shared/components/field/group/group';
import { AlertStore } from '@shared/stores/alert-store';
import { RequestDataUtil } from '@shared/utils/request-data-util';
import { defaultIfEmpty, forkJoin } from 'rxjs';

@Component({
  selector: 'collaborative-add',
  imports: [ReactiveFormsModule, Group],
  templateUrl: './add.html',
  styles: ``,
})
export class Add {
  private readonly formBuilder = inject(FormBuilder);
  private readonly alertApi = inject(CollaborativeApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);
  private readonly utils = inject(RequestDataUtil);

  readonly disasterId = input.required<string>();
  readonly id = input<string>();

  readonly addSchema = addSchema;
  readonly addForm = this.formBuilder.group({});

  waiting = false;

  constructor() {
    effect(() => {
      const id = this.id();
      if (!id) {
        return;
      }
      this.alertApi.getAlert(this.disasterId(), id).subscribe({
        next: (alert) => {
          this.addForm.reset();
          this.addForm.patchValue(alert);
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.alertStore.addAlert({
            type: 'error',
            message: 'Error al obtener la alerta',
          });
          this.router.navigate(['/disasters']);
        },
      });
    });
  }

  addAlert() {
    this.waiting = true;
    if (this.addForm.invalid) {
      this.alertStore.addAlert({
        message: 'Revisa los campos inválidos',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    const alert = this.addForm.getRawValue() as AddAlert;

    const media = (alert.content.media || []) as any[];
    delete alert.content.media;

    const disasterId = this.disasterId();
    const id = this.id();
    const action = id
      ? this.alertApi.updateAlert(disasterId, id, alert)
      : this.alertApi.createAlert(disasterId, alert);

    action.subscribe({
      next: (newAlert) => {
        this.alertStore.addAlert({
          message: this.id() ? 'Alerta actualizada correctamente' : 'Alerta creada correctamente',
          type: 'success',
        });
        this.addMedia(disasterId, newAlert._id, media);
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

  addMedia(disasterId: string, alertId: string, media: any[]) {
    const requests = media
      .filter((m) => m.file && m.caption)
      .map((m) => this.utils.toFormData(m))
      .map((m) => this.alertApi.addMedia(disasterId, alertId, m));

    forkJoin(requests)
      .pipe(defaultIfEmpty([]))
      .subscribe({
        next: (alerts) => {
          if (alerts.length === 0) {
            this.waiting = false;
            this.router.navigate(['/disasters', disasterId, 'alerts']);
            return;
          }
          this.alertStore.addAlert({
            message: 'Imágenes agregadas correctamente',
            type: 'success',
          });
          this.waiting = false;
          this.router.navigate(['/disasters', disasterId, 'alerts']);
        },
        error: (error) => {
          console.error(error);
          this.alertStore.addAlert({
            message: error.error.message,
            type: 'error',
          });
          this.waiting = false;
          this.router.navigate(['/disasters', disasterId, 'alerts']);
        },
      });
  }
}
