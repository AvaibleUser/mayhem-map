import { CommonModule } from '@angular/common';
import { Component, inject, input, model } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FieldConfig } from '@shared/models/field.model';

@Component({
  selector: 'field-base',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './base.html',
  styles: ``,
})
export class Base<Field extends FieldConfig, Form extends AbstractControl> {
  protected readonly formBuilder = inject(FormBuilder);

  readonly size = input<'xs' | 'sm' | 'md' | 'lg' | 'xl'>();
  readonly array = input<string>();
  readonly config = input.required<Field>();
  readonly control = input.required<Form>();
  readonly parent = model.required<FormGroup>();

  get invalid(): boolean {
    const field = this.config().key;
    const parent = this.parent();
    return !!(parent.get(field)?.touched && parent.get(field)?.invalid);
  }

  private createValidators(field: FieldConfig): any[] {
    const validators = [];
    if (field.required) {
      validators.push(Validators.required);
    }
    if (field.type === 'text') {
      if (field.min) {
        validators.push(Validators.minLength(field.min));
      }
      if (field.max) {
        validators.push(Validators.maxLength(field.max));
      }
    }
    if (field.type === 'number') {
      if (field.min) {
        validators.push(Validators.min(field.min));
      }
      if (field.max) {
        validators.push(Validators.max(field.max));
      }
    }
    if (field.type === 'select') {
      validators.push(Validators.pattern(/^.+$/));
    }
    return validators;
  }

  protected createControl(field: FieldConfig): AbstractControl {
    const validators = this.createValidators(field);
    switch (field.type) {
      case 'array':
        return this.formBuilder.array([]);
      case 'group':
        return this.formBuilder.group({});
      case 'geometry':
        return this.formBuilder.group({ type: field.geometryType, coordinates: [] });
      case 'number':
        return this.formBuilder.control(0, validators);
      case 'date':
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        let iso = now.toISOString();
        switch (field.unit) {
          case 'time':
            iso = iso.slice(11, 16);
            break;
          case 'date':
            iso = iso.split('T')[0];
            break;
          default:
            iso = iso.slice(0, 16);
        }
        return this.formBuilder.control(iso, validators);
      case 'file':
        return this.formBuilder.control(null, validators);
      default:
        return this.formBuilder.control('', validators);
    }
  }
}
