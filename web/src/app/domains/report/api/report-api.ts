import {
  AddAffectedPeople,
  AddDisaster,
  BaseDisaster,
  Filter,
  GeneralDisaster,
  Location,
} from '@/report/models/disaster.model';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Page, Pageable } from '@shared/models/pageable.model';

@Injectable({
  providedIn: 'root',
})
export class ReportApi {
  private readonly api = environment.apiUrl;
  private readonly http = inject(HttpClient);

  private toParams(
    params: [string, string | number | boolean | string[]][],
  ): Record<string, string | number | boolean | string[]> {
    return params.reduce(
      (acc, [key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          acc[key] = value;
        }
        return acc;
      },
      {} as Record<string, string | number | boolean | string[]>,
    );
  }

  getDisasters(pageable: Pageable = {}, filter: Filter = {}) {
    const params = this.toParams(Object.entries(pageable).concat(Object.entries(filter)));

    return this.http.get<Page<GeneralDisaster>>(`${this.api}/disasters`, {
      params,
    });
  }

  getDisaster(id: string) {
    return this.http.get<BaseDisaster>(`${this.api}/disasters/${id}`);
  }

  getEarthquakes() {
    return this.http.get<GeneralDisaster<'NATURAL', 'EARTHQUAKE'>[]>(
      `${this.api}/disasters/earthquakes`,
    );
  }

  createDisaster(disaster: AddDisaster) {
    return this.http.post<BaseDisaster>(`${this.api}/disasters`, disaster);
  }

  updateDisaster(id: string, disaster: AddDisaster) {
    return this.http.put<BaseDisaster>(`${this.api}/disasters/${id}`, disaster);
  }

  finishDisaster(id: string) {
    return this.http.patch<BaseDisaster>(`${this.api}/disasters/${id}/status`, {});
  }

  addAffectedPeople(id: string, people: AddAffectedPeople) {
    return this.http.post<BaseDisaster>(`${this.api}/disasters/${id}/affected-people`, people);
  }

  updateLocation(id: string, location: Location) {
    return this.http.patch<BaseDisaster>(`${this.api}/disasters/${id}/location`, location);
  }

  addImage(id: string, image: FormData) {
    return this.http.patch<BaseDisaster>(`${this.api}/disasters/${id}/images`, image);
  }
}
