import { BaseDisaster } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { LucideAngularModule, Users } from 'lucide-angular';
import { NgApexchartsModule } from 'ng-apexcharts';

type Affected = NonNullable<BaseDisaster['affectedPeople']>;

type LatestAffected = Required<BaseDisaster>['affectedPeople'][0];

@Component({
  selector: 'report-affected-people',
  imports: [CommonModule, LucideAngularModule, NgApexchartsModule],
  templateUrl: './affected-people.html',
  styles: ``,
})
export class AffectedPeople {
  readonly $affectedPeople = input.required<Affected>({ alias: 'affectedPeople' });

  readonly Users = Users;

  readonly latestAffected = computed<LatestAffected | null>(() => {
    const people = this.$affectedPeople();
    if (!people || people.length === 0) {
      return null;
    }
    return people[people.length - 1];
  });

  readonly chartSeries = computed<ApexAxisChartSeries>(() => {
    const people = this.$affectedPeople();
    if (!people || people.length === 0) {
      return [];
    }
    return [
      {
        name: 'Fallecidos',
        data: people.map((entry) => ({ x: new Date(entry.updatedAt || 0), y: entry.dead || 0 })),
      },
      {
        name: 'Heridos',
        data: people.map((entry) => ({ x: new Date(entry.updatedAt || 0), y: entry.injured || 0 })),
      },
      {
        name: 'Desplazados',
        data: people.map((entry) => ({
          x: new Date(entry.updatedAt || 0),
          y: entry.displaced || 0,
        })),
      },
      {
        name: 'Desaparecidos',
        data: people.map((entry) => ({ x: new Date(entry.updatedAt || 0), y: entry.missing || 0 })),
      },
    ];
  });

  readonly chartConfig: ApexChart & { type: 'line' } = {
    type: 'line',
    height: 280,
    toolbar: { show: false },
    zoom: { enabled: false },
    fontFamily: 'inherit',
    foreColor: '#6b7280',
  };

  readonly xaxis: ApexXAxis = {
    type: 'datetime',
    labels: {
      style: { colors: '#6b7280', fontSize: '11px' },
      datetimeFormatter: { year: 'yyyy', month: 'MMM yy', day: 'dd MMM', hour: 'HH:mm' },
    },
    tooltip: { enabled: false },
  };

  readonly yaxis: ApexYAxis = {
    labels: { style: { colors: '#6b7280', fontSize: '11px' } },
    title: { text: 'Personas', style: { color: '#6b7280', fontSize: '12px' } },
  };

  readonly chartColors = ['#dc2626', '#f59e0b', '#3b82f6', '#6b7280'];
  readonly stroke: ApexStroke = { width: 3, curve: 'smooth' };
  readonly markers: ApexMarkers & { colors?: string[] } = { size: 4, hover: { size: 6 } };
  readonly legend: ApexLegend = {
    position: 'top',
    horizontalAlign: 'right',
    fontSize: '12px',
    labels: { colors: '#6b7280' },
    itemMargin: { horizontal: 12, vertical: 4 },
  };

  readonly tooltip: ApexTooltip = {
    theme: 'dark',
    x: { format: 'dd MMM yyyy HH:mm' },
    y: {
      formatter: (value: number) => {
        return value.toLocaleString('es-ES');
      },
    },
  };
}
