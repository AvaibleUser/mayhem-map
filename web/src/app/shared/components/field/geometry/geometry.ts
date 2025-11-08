import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  computed,
  effect,
  ElementRef,
  signal,
  viewChild,
} from '@angular/core';
import { AbstractControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { GeometryFieldConfig } from '@shared/models/field.model';
import { Geo, LongLat } from '@shared/models/location.model';
import * as L from 'leaflet';
import { Eraser, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'field-geometry',
  imports: [Base, CommonModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './geometry.html',
  styles: ``,
})
export class Geometry<T extends { [K in keyof T]: AbstractControl<any> }>
  extends Base<GeometryFieldConfig, FormGroup<T>>
  implements AfterViewInit
{
  readonly geometry = signal<Geo>({ type: 'Point', coordinates: [] });
  readonly map = viewChild.required<ElementRef<HTMLDivElement>>('map');
  readonly errors = computed(() => {
    const { type, coordinates } = this.geometry();
    if (coordinates.length === 0) {
      return this.config().required ? { required: true } : null;
    }
    switch (type) {
      case 'Point':
        if (coordinates.length !== 2) {
          return { minlength: { requiredLength: 2 } };
        }
        break;

      case 'Polygon':
        const inner = coordinates[0] as [number, number][];
        if (
          !Array.isArray(inner) ||
          inner.length < 4 ||
          !Array.isArray(inner[0]) ||
          inner.some((c) => c.length !== 2)
        ) {
          return { minlength: { requiredLength: 2 } };
        }
        break;
    }
    return null;
  });

  readonly Clear = Eraser;

  touched = false;
  leafletmap?: L.Map;
  lastGeometry?: L.GeoJSON;

  constructor() {
    super();
    effect(() => {
      const geometry = this.geometry();
      const control = this.control();

      if (this.touched) {
        control.patchValue(geometry as any);
        control.markAsTouched();
      }
      control.setErrors(this.errors());

      if (!this.leafletmap) return;
      this.addGeometry(geometry);
    });
  }

  ngAfterViewInit(): void {
    this.initMap();
    const control = this.control();
    control.valueChanges.subscribe((val) => {
      if (!this.touched) {
        this.geometry.set(val as Geo);
        this.addGeometry(val as Geo);
      }
    });
  }

  setType(event?: Event) {
    this.touched = true;
    this.geometry.update(({ type }) => ({
      type: event ? ((event.target as HTMLSelectElement).value as Geo['type']) : type,
      coordinates: [],
    }));
  }

  setCoordinates(event: L.LeafletMouseEvent) {
    this.touched = true;
    this.geometry.update(({ type, coordinates }) => {
      switch (type) {
        case 'Point':
          return { type, coordinates: [event.latlng.lng, event.latlng.lat] };

        case 'Polygon':
          if (!Array.isArray(coordinates[0])) {
            coordinates = [[[event.latlng.lng, event.latlng.lat]]];
          }
          return {
            type,
            coordinates: [[...(coordinates[0] as LongLat[]), [event.latlng.lng, event.latlng.lat]]],
          };
      }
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

    const center = [15.783471, -90.230759] as [number, number];

    this.leafletmap = L.map(this.map().nativeElement, { center, zoom: 7 });
    this.leafletmap.on('click', this.setCoordinates.bind(this));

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
