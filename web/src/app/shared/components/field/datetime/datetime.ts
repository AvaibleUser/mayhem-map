import { CommonModule } from '@angular/common';
import { Component, effect } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { DateFieldConfig } from '@shared/models/field.model';

@Component({
  selector: 'field-datetime',
  imports: [Base, ReactiveFormsModule, CommonModule],
  templateUrl: './datetime.html',
  styles: ``,
})
export class Datetime<T> extends Base<DateFieldConfig, FormControl<T>> {
  constructor() {
    super();
    effect(() => {
      this.control().valueChanges.subscribe((val) => {
        if (!val || !(val as string).includes('Z')) return;
        const now = new Date(val as string);
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        let iso = now.toISOString();
        switch (this.config().unit) {
          case 'time':
            iso = iso.slice(11, 16);
            break;
          case 'date':
            iso = iso.split('T')[0];
            break;
          default:
            iso = iso.slice(0, 16);
        }
        this.control().setValue(iso as any);
      });
    });
  }
}
