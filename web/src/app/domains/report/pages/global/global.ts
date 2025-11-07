import { DisasterApi } from '@/report/api/report-api';
import { DisasterPopup } from '@/report/components/disaster-popup/disaster-popup';
import { Filter } from '@/report/models/disaster.model';
import { filterSchema } from '@/report/pages/global/global.schema';
import { HttpErrorResponse } from '@angular/common/http';
import {
  AfterViewInit,
  ApplicationRef,
  Component,
  createComponent,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  inputBinding,
  signal,
  viewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Group } from '@shared/components/field/group/group';
import { AlertStore } from '@shared/stores/alert-store';
import * as L from 'leaflet';
import { Eraser, LucideAngularModule } from 'lucide-angular';

const emptyFilter: Filter = {
  type: '',
  subtype: '',
  startDate: '',
  endDate: '',
  point: undefined,
  radius: undefined,
};

@Component({
  selector: 'report-global',
  imports: [ReactiveFormsModule, Group, LucideAngularModule],
  templateUrl: './global.html',
  styles: ``,
})
export class Global implements AfterViewInit {
  private readonly injector = inject(EnvironmentInjector);
  private readonly appRef = inject(ApplicationRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly disasterApi = inject(DisasterApi);
  private readonly alertStore = inject(AlertStore);
  private readonly router = inject(Router);

  readonly point = signal<[number, number] | undefined>(undefined);
  readonly radius = signal<number | undefined>(undefined);
  readonly map = viewChild.required<ElementRef<HTMLDivElement>>('map');

  readonly filterSchema = filterSchema;
  readonly filterForm = this.formBuilder.group({ point: this.formBuilder.array([0, 0]) });

  readonly Clear = Eraser;

  disasters: L.GeoJSON[] = [];
  waiting = false;
  leafletmap?: L.Map;
  lastCircle?: L.Circle;

  constructor() {
    effect(() => {
      const point = this.point();

      this.filterForm.get('point')?.patchValue(point as any, { emitEvent: false });
    });
    effect(() => {
      const point = this.point();
      const radius = this.radius();

      if (!this.leafletmap) return;
      this.addCircle(point, radius);
    });
  }

  ngAfterViewInit(): void {
    this.initMap();

    this.filterForm.get('point')?.valueChanges.subscribe((point) => {
      this.point.set(point as any);
    });
    this.filterForm.get('radius')?.valueChanges.subscribe((radius) => {
      this.radius.set(radius as any);
    });
    this.filterLocations();
  }

  clear() {
    this.filterForm.patchValue(emptyFilter);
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
    this.leafletmap.on('click', (event) => {
      this.point.set([event.latlng.lng, event.latlng.lat]);
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.leafletmap);
  }

  addCircle(point: [number, number] | undefined, radius: number | undefined) {
    if (this.lastCircle) {
      this.leafletmap?.removeLayer(this.lastCircle);
    }
    if (!point || !radius) return;

    this.lastCircle = L.circle(L.GeoJSON.coordsToLatLng(point), {
      radius,
    }).addTo(this.leafletmap!);
    this.leafletmap?.setView(this.lastCircle.getBounds().getCenter());
  }

  filterLocations() {
    this.waiting = true;
    if (this.filterForm.invalid) {
      this.alertStore.addAlert({
        message: 'Revisa los campos inválidos',
        type: 'error',
      });
      this.waiting = false;
      return;
    }

    const filter = this.filterForm.getRawValue() as Filter;
    this.disasters.forEach((disaster) => {
      this.leafletmap?.removeLayer(disaster);
    });
    this.disasters = [];
    this.getDisasters(0, filter);
  }

  getDisasters(page: number, filter: Filter) {
    this.disasterApi.getDisasters({ page }, filter).subscribe({
      next: (disasterPage) => {
        this.disasters = this.disasters.concat(
          disasterPage.content
            .filter((disaster) => !!disaster.location)
            .map((disaster) => {
              const geometry = L.geoJSON(disaster.location!.geometry, {
                onEachFeature: (_, layer) => {
                  const host = document.createElement('popup-host');
                  const card = createComponent(DisasterPopup, {
                    environmentInjector: this.injector,
                    hostElement: host,
                    bindings: [inputBinding('data', () => disaster)],
                  });
                  this.appRef.attachView(card.hostView);
                  layer.bindPopup(host);
                },
              });
              geometry.addTo(this.leafletmap!);
              return geometry;
            }),
        );

        if (disasterPage.totalPages > page + 1) {
          this.getDisasters(page + 1, filter);
          return;
        }
        this.alertStore.addAlert({
          message: 'Ubicaciones filtradas correctamente',
          type: 'success',
        });
        this.waiting = false;
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
        this.alertStore.addAlert({
          message: error.error.message,
          type: 'error',
        });
        this.waiting = false;
      },
    });
  }
}
