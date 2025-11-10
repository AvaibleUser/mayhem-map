import { CommonModule } from '@angular/common';
import { Component, effect, forwardRef } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';
import { Archive } from '@shared/components/field/archive/archive';
import { Base } from '@shared/components/field/base/base';
import { Datetime } from '@shared/components/field/datetime/datetime';
import { Group } from '@shared/components/field/group/group';
import { Numeric } from '@shared/components/field/numeric/numeric';
import { Select } from '@shared/components/field/select/select';
import { Text } from '@shared/components/field/text/text';
import { Textarea } from '@shared/components/field/textarea/textarea';
import { ArrayFieldConfig, FieldConfig } from '@shared/models/field.model';
import { LucideAngularModule, Plus, Trash2 } from 'lucide-angular';

@Component({
  selector: 'field-list',
  imports: [
    Base,
    ReactiveFormsModule,
    CommonModule,
    LucideAngularModule,
    Text,
    Textarea,
    Numeric,
    Datetime,
    Select,
    Archive,
    forwardRef(() => Group),
  ],
  templateUrl: './list.html',
  styles: ``,
})
export class List<T> extends Base<ArrayFieldConfig, FormArray<AbstractControl<T>>> {
  readonly Add = Plus;
  readonly Delete = Trash2;

  constructor() {
    super();
    effect(() => {
      const config = this.config();
      new Array(this.min).fill(null).forEach(() => this.addItem(this.control(), config));
    });
  }

  get min() {
    const config = this.config();
    return config.minItems || config.required ? 1 : 0;
  }

  toControl(item: AbstractControl): FormControl {
    return item as FormControl;
  }

  isAddable(config: ArrayFieldConfig, control: FormArray): boolean {
    return !config.maxItems || control.length < config.maxItems;
  }

  addItem(control: FormArray, config: ArrayFieldConfig): void {
    control.push(this.createControl(config.itemConfig));
  }

  removeItem(index: number, control: FormArray): void {
    control.removeAt(index);
  }

  getConfig(config: FieldConfig, index: number): FieldConfig {
    return {
      ...config,
      key: `${index}`,
      label: config.label ? `${config.label} No.${index + 1}` : '',
    };
  }

  getControl(control: AbstractControl): FormControl {
    return control as FormControl;
  }

  getArray(control: AbstractControl): FormArray {
    return control as FormArray;
  }

  getGroup(control: AbstractControl): FormGroup {
    return control as FormGroup;
  }
}
