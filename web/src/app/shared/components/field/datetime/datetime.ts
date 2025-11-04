import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { DateFieldConfig } from '@shared/models/field.model';

@Component({
  selector: 'field-datetime',
  imports: [Base, ReactiveFormsModule],
  templateUrl: './datetime.html',
  styles: ``,
})
export class Datetime<T> extends Base<DateFieldConfig, FormControl<T>> {}
