import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { NumberFieldConfig } from '@shared/models/field.model';

@Component({
  selector: 'field-numeric',
  imports: [Base, ReactiveFormsModule, CommonModule],
  templateUrl: './numeric.html',
  styles: ``,
})
export class Numeric<T> extends Base<NumberFieldConfig, FormControl<T>> {}
