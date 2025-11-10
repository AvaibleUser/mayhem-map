import { AddEvent, EventInfo } from '@/follow-up/models/event.model';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class FollowUpApi {
  private readonly api = environment.apiUrl;
  private readonly http = inject(HttpClient);

  getEvents(disasterId: string) {
    return this.http.get<EventInfo[]>(`${this.api}/disasters/${disasterId}/events`);
  }

  getEvent(disasterId: string, eventId: string) {
    return this.http.get<EventInfo>(`${this.api}/disasters/${disasterId}/events/${eventId}`);
  }

  createEvent(disasterId: string, event: AddEvent) {
    return this.http.post<EventInfo>(`${this.api}/disasters/${disasterId}/events`, event);
  }

  updateEvent(disasterId: string, eventId: string, event: AddEvent) {
    return this.http.put<EventInfo>(`${this.api}/disasters/${disasterId}/events/${eventId}`, event);
  }

  addImage(disasterId: string, id: string, image: FormData) {
    return this.http.patch<EventInfo>(
      `${this.api}/disasters/${disasterId}/events/${id}/images`,
      image,
    );
  }

  deleteImage(disasterId: string, eventId: string, index: number) {
    return this.http.delete<void>(
      `${this.api}/disasters/${disasterId}/events/${eventId}/images/${index}`,
    );
  }

  deleteEvent(disasterId: string, eventId: string) {
    return this.http.delete<void>(`${this.api}/disasters/${disasterId}/events/${eventId}`);
  }
}
