import { Location as LocationModel } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { afterNextRender, Component, ElementRef, input, viewChild } from '@angular/core';
import * as L from 'leaflet';
import { LucideAngularModule, MapPin } from 'lucide-angular';

@Component({
  selector: 'report-location',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './location.html',
  styles: ``,
})
export class Location {
  readonly $location = input.required<LocationModel>({ alias: 'location' });

  readonly map = viewChild.required<ElementRef<HTMLDivElement>>('map');

  readonly MapPin = MapPin;

  leafletmap?: L.Map;

  constructor() {
    afterNextRender(() => {
      if (this.leafletmap) return;
      this.initMap();
    });
  }

  initMap() {
    const defaultIcon = L.icon({
      iconUrl: 'assets/marker-icon.png',
      shadowUrl: 'assets/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
    });
    L.Marker.prototype.options.icon = defaultIcon;

    const geometry = this.$location().geometry;
    const center = !geometry?.type
      ? ([15.783471, -90.230759] as [number, number])
      : geometry?.type === 'Point'
      ? (geometry.coordinates as [number, number])
      : (geometry.coordinates[0] as [number, number][]).reduce(
          (acc, [lon, lat]) => {
            acc[1] += lon / (geometry.coordinates[0] as [number, number][]).length;
            acc[0] += lat / (geometry.coordinates[0] as [number, number][]).length;
            return acc;
          },
          [0, 0]
        );

    this.leafletmap = L.map(this.map().nativeElement, {
      center,
      zoom: 18,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.leafletmap);

    if (geometry?.type === 'Polygon') {
      const coordinates = (geometry.coordinates[0] as [number, number][]).map((coordinate) =>
        coordinate.reverse()
      ) as [number, number][];
      L.polygon(coordinates, { color: '#f38ba8' }).addTo(this.leafletmap);
    } else if (geometry?.type === 'Point') {
      const coordinates = geometry.coordinates.reverse() as [number, number];
      L.marker(coordinates).addTo(this.leafletmap);
    }
  }
}
