import { CommonModule } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { FileFieldConfig } from '@shared/models/field.model';

@Component({
  selector: 'field-archive',
  imports: [Base, ReactiveFormsModule, CommonModule],
  templateUrl: './archive.html',
  styles: ``,
})
export class Archive<T> extends Base<FileFieldConfig, FormControl<T>> {
  changeFile(event: Event): void {
    this.control().patchValue((event.target as HTMLInputElement).files![0] as any);
  }
}
