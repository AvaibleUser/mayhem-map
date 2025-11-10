import { AddAlert, AlertInfo } from '@/collaborative/models/alert.model';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class CollaborativeApi {
  private readonly api = environment.apiUrl;
  private readonly http = inject(HttpClient);

  getAlerts(disasterId: string) {
    return this.http.get<AlertInfo[]>(`${this.api}/disasters/${disasterId}/alerts`);
  }

  getAlert(disasterId: string, alertId: string) {
    return this.http.get<AlertInfo>(`${this.api}/disasters/${disasterId}/alerts/${alertId}`);
  }

  createAlert(disasterId: string, alert: AddAlert) {
    return this.http.post<AlertInfo>(`${this.api}/disasters/${disasterId}/alerts`, alert);
  }

  updateAlert(disasterId: string, alertId: string, alert: AddAlert) {
    return this.http.put<AlertInfo>(`${this.api}/disasters/${disasterId}/alerts/${alertId}`, alert);
  }

  addMedia(disasterId: string, alertId: string, media: FormData) {
    return this.http.patch<AlertInfo>(
      `${this.api}/disasters/${disasterId}/alerts/${alertId}/media`,
      media,
    );
  }

  verifyAlert(disasterId: string, alertId: string) {
    return this.http.patch<AlertInfo>(
      `${this.api}/disasters/${disasterId}/alerts/${alertId}/verify`,
      {},
    );
  }

  deleteAlert(disasterId: string, alertId: string) {
    return this.http.delete<void>(`${this.api}/disasters/${disasterId}/alerts/${alertId}`);
  }
}
