import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, effect, ElementRef, signal, viewChild } from '@angular/core';
import { AbstractControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Base } from '@shared/components/field/base/base';
import { GeometryFieldConfig } from '@shared/models/field.model';
import * as L from 'leaflet';
import { Eraser, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'field-geometry',
  imports: [Base, CommonModule, FormsModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './geometry.html',
  styles: ``,
})
export class Geometry<T extends { [K in keyof T]: AbstractControl<any> }>
  extends Base<GeometryFieldConfig, FormGroup<T>>
  implements AfterViewInit
{
  readonly type = signal('Point');
  readonly coordinates = signal<[number, number] | [number, number][][]>([]);
  readonly map = viewChild.required<ElementRef<HTMLDivElement>>('map');

  readonly Clear = Eraser;

  touched = false;
  leafletmap?: L.Map;
  lastGeometry?: L.Polygon | L.Marker;

  constructor() {
    super();
    effect(() => {
      const type = this.type();
      const coordinates = this.coordinates();
      const control = this.control();

      if (this.touched) {
        control.get('coordinates')!.patchValue(coordinates as any);
        control.get('type')!.patchValue(type as any);
      }

      let errors = null;
      switch (type) {
        case 'Point':
          if (coordinates.length !== 2) {
            errors = { required: true };
          }
          break;
        case 'Polygon':
          const inner = coordinates[0] as [number, number][];
          if (
            !Array.isArray(inner) ||
            inner.length < 3 ||
            !Array.isArray(inner[0]) ||
            inner.some((c) => c.length !== 2)
          ) {
            errors = { required: true };
          }
          break;
      }
      control.setErrors(errors);
      if (this.touched) {
        control.markAsTouched();
      }

      if (!this.leafletmap) return;
      this.addGeometry(coordinates);
    });
  }

  ngAfterViewInit(): void {
    this.initMap();
    const control = this.control();
    control.get('coordinates')?.valueChanges.subscribe((val) => {
      if (!this.touched) {
        this.coordinates.set(val);
        this.addGeometry(val);
      }
    });
    control.get('type')?.valueChanges.subscribe((val) => {
      if (!this.touched) {
        this.type.set(val);
      }
    });
  }

  setType(event: Event) {
    this.touched = true;
    this.type.set((event.target as HTMLSelectElement).value);
    this.coordinates.set([]);
  }

  setCoordinates(event: L.LeafletMouseEvent) {
    this.touched = true;
    switch (this.type()) {
      case 'Point':
        this.coordinates.set([event.latlng.lng, event.latlng.lat]);
        break;
      case 'Polygon':
        this.coordinates.update((coordinates) => {
          if (typeof coordinates[0] === 'number') {
            coordinates = [[]];
          }
          return [
            [...(coordinates[0] as [number, number][]), [event.latlng.lng, event.latlng.lat]],
          ];
        });
        break;
    }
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

  addGeometry(coordinates: [number, number] | [number, number][][]) {
    if (this.lastGeometry) {
      this.leafletmap?.removeLayer(this.lastGeometry);
    }
    if (this.coordinates().length === 0) return;

    switch (this.type()) {
      case 'Polygon':
        const polygon = (coordinates[0] as [number, number][]).map((coordinate) =>
          coordinate.slice().reverse(),
        ) as [number, number][];
        if (polygon.length < 3) return;
        this.lastGeometry = L.polygon(polygon, { color: '#f38ba8' }).addTo(this.leafletmap!);
        this.leafletmap!.fitBounds(this.lastGeometry.getBounds(), { padding: [20, 20] });
        break;

      case 'Point':
        const point = coordinates.slice().reverse() as [number, number];
        this.lastGeometry = L.marker(point).addTo(this.leafletmap!);
        this.leafletmap!.setView(point);
        break;
    }
  }
}
