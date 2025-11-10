import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { TextFieldConfig } from '@shared/models/field.model';
import { Eye, EyeClosed, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'field-text',
  imports: [Base, ReactiveFormsModule, CommonModule, LucideAngularModule],
  templateUrl: './text.html',
  styles: ``,
})
export class Text<T> extends Base<TextFieldConfig, FormControl<T>> {
  readonly Hide = Eye;
  readonly Show = EyeClosed;

  readonly showPassword = signal(false);
}
