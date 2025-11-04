import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { SelectFieldConfig } from '@shared/models/field.model';
import { of } from 'rxjs';

@Component({
  selector: 'field-select',
  imports: [Base, ReactiveFormsModule, CommonModule],
  templateUrl: './select.html',
  styles: ``,
})
export class Select<T> extends Base<SelectFieldConfig, FormControl<T>> {
  getOptions(config: SelectFieldConfig) {
    if (Array.isArray(config.options)) {
      return of(config.options);
    } else {
      return config.options;
    }
  }

  override get invalid(): boolean {
    const control = this.control();
    return super.invalid || (control.touched && control.value === '' && !!this.config().required);
  }
}
