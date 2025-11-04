import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { TextareaFieldConfig } from '@shared/models/field.model';

@Component({
  selector: 'field-textarea',
  imports: [Base, ReactiveFormsModule],
  templateUrl: './textarea.html',
  styles: ``,
})
export class Textarea<T> extends Base<TextareaFieldConfig, FormControl<T>> {}
