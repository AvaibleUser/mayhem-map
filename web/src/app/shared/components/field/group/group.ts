import { CommonModule } from '@angular/common';
import { Component, effect, input } from '@angular/core';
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
import { Geometry } from '@shared/components/field/geometry/geometry';
import { List } from '@shared/components/field/list/list';
import { Numeric } from '@shared/components/field/numeric/numeric';
import { Select } from '@shared/components/field/select/select';
import { Text } from '@shared/components/field/text/text';
import { Textarea } from '@shared/components/field/textarea/textarea';
import { FieldConfig, GroupFieldConfig } from '@shared/models/field.model';

@Component({
  selector: 'field-group',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Text,
    Textarea,
    Numeric,
    Datetime,
    Select,
    List,
    Geometry,
    Archive,
  ],
  templateUrl: './group.html',
  styles: ``,
})
export class Group<T extends { [K in keyof T]: AbstractControl<any> }> extends Base<
  GroupFieldConfig,
  FormGroup<T>
> {
  readonly oneColumn = input<boolean>();

  private manageControl() {
    const config = this.config();
    const control = this.control() as FormGroup;

    config.fields.forEach((field) => {
      if (control.get(field.key)) {
        return;
      }
      control.addControl(field.key, this.createControl(field));
    });
  }

  constructor() {
    super();
    effect(() => {
      this.manageControl();
    });
  }

  getTrack(field: FieldConfig): string {
    if (field.dependsOn) {
      return `${field.key}-${field.dependsOn.key}-${field.dependsOn.value}`;
    }
    return field.key;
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

  noDependsOn(config: FieldConfig, control: FormGroup): boolean {
    if (!control.get(config.key)) {
      return false;
    }
    if (!config.dependsOn) {
      return true;
    }
    return control.get(config.dependsOn.key)?.value === config.dependsOn.value;
  }
}
