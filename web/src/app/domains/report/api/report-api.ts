import {
  AddAffectedPeople,
  AddDisaster,
  BaseDisaster,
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
export class DisasterApi {
  private readonly api = environment.apiUrl;
  private readonly http = inject(HttpClient);

  getDisasters(pageable: Pageable = {}) {
    const params = Object.entries(pageable).reduce(
      (acc, [key, value]) => {
        if (value !== undefined && value !== null) {
          acc[key] = value.toString();
        }
        return acc;
      },
      {} as Record<string, string | number | boolean>,
    );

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

  addAffectedPeople(id: string, people: AddAffectedPeople) {
    return this.http.post<BaseDisaster>(`${this.api}/disasters/${id}/affected-people`, people);
  }

  updateLocation(id: string, location: Location) {
    return this.http.patch<BaseDisaster>(`${this.api}/disasters/${id}/location`, location);
  }

  addImage(id: string, image: FormData) {
    return this.http.patch(`${this.api}/disasters/${id}/images`, image);
  }
}
