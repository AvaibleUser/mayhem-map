import { FollowUpApi } from '@/follow-up/api/follow-up-api';
import { AddEvent } from '@/follow-up/models/event.model';
import { addSchema } from '@/follow-up/pages/add/add.schema';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Group } from '@shared/components/field/group/group';
import { AlertStore } from '@shared/stores/alert-store';

@Component({
  selector: 'follow-up-add',
  imports: [ReactiveFormsModule, Group],
  templateUrl: './add.html',
  styles: ``,
})
export class Add {
  private readonly formBuilder = inject(FormBuilder);
  private readonly eventApi = inject(FollowUpApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);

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
      this.eventApi.getEvent(this.disasterId(), id).subscribe({
        next: (event) => {
          this.addForm.reset();
          this.addForm.patchValue(event);
        },
        error: (error: HttpErrorResponse) => {
          console.error(error);
          this.alertStore.addAlert({
            type: 'error',
            message: 'Error al obtener el evento',
          });
          this.router.navigate(['/disasters']);
        },
      });
    });
  }

  addEvent() {
    this.waiting = true;
    if (this.addForm.invalid) {
      this.alertStore.addAlert({
        message: 'Revisa los campos inválidos',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    const event = this.addForm.getRawValue() as AddEvent;
    const disasterId = this.disasterId();
    const id = this.id();
    const action = id
      ? this.eventApi.updateEvent(disasterId, id, event)
      : this.eventApi.createEvent(disasterId, event);
    action.subscribe({
      next: (newEvent) => {
        this.alertStore.addAlert({
          message: this.id() ? 'Evento actualizado correctamente' : 'Evento creado correctamente',
          type: 'success',
        });
        this.waiting = false;
        this.router.navigate(['/disasters', newEvent.disaster, 'events']);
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
