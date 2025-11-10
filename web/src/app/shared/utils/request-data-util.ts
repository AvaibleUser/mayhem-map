import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RequestDataUtil {
  toFormData(data: { [key: string]: unknown }, ...ignore: string[]): FormData {
    const formData = new FormData();

    function addValues(data: { [key: string]: unknown }): void {
      Object.entries(data).forEach(([key, value]) => {
        if (value === null || value === undefined || value === '' || ignore.includes(key)) {
          return;
        }
        if (Array.isArray(value)) {
          value.forEach((item) => {
            const val = item instanceof File ? item : item.toString();
            formData.append(`${key}`, val);
          });
          return;
        }
        if (typeof value === 'object' && !(value instanceof File)) {
          addValues(value as { [key: string]: unknown });
          return;
        }
        const val = value instanceof File ? value : value.toString();
        formData.append(key, val);
      });
    }

    addValues(data);
    return formData;
  }
}
