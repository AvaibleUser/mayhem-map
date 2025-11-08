import { Component, effect, ElementRef, input, viewChild } from '@angular/core';
import { Geo } from '@shared/models/location.model';
import * as L from 'leaflet';

@Component({
  selector: 'app-map',
  imports: [],
  templateUrl: './map.html',
  styles: ``,
})
export class Map {
  readonly geometry = input.required<Geo>();

  readonly map = viewChild.required<ElementRef<HTMLDivElement>>('map');

  leafletmap?: L.Map;
  lastGeometry?: L.GeoJSON;

  constructor() {
    effect(() => {
      const geometry = this.geometry();

      if (!this.leafletmap) return;
      this.addGeometry(geometry);
    });
  }

  ngAfterViewInit(): void {
    this.initMap();
    this.addGeometry(this.geometry());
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

    const center = [15.783471, -90.230759] as [number, number];

    this.leafletmap = L.map(this.map().nativeElement, { center, zoom: 7 });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.leafletmap);
  }

  addGeometry(geometry: Geo) {
    if (this.lastGeometry) {
      this.leafletmap?.removeLayer(this.lastGeometry);
    }
    if (geometry.coordinates.length === 0) return;
    switch (geometry.type) {
      case 'Polygon':
        if (geometry.coordinates[0].length < 4) return;
        break;
    }

    this.lastGeometry = L.geoJSON(geometry).addTo(this.leafletmap!);
    if (geometry.type === 'Point') {
      this.leafletmap?.setView(this.lastGeometry.getBounds().getCenter());
    } else {
      this.leafletmap?.fitBounds(this.lastGeometry.getBounds(), { padding: [20, 20] });
    }
  }
}
