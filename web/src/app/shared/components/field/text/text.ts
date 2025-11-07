import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { TextFieldConfig } from '@shared/models/field.model';

@Component({
  selector: 'field-text',
  imports: [Base, ReactiveFormsModule, CommonModule],
  templateUrl: './text.html',
  styles: ``,
})
export class Text<T> extends Base<TextFieldConfig, FormControl<T>> {}
