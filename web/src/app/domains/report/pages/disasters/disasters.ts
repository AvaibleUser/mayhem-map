import { DisasterApi } from '@/report/api/report-api';
import { DisasterCard } from '@/report/components/disaster-card/disaster-card';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Paged } from '@shared/components/paged/paged';
import { Pageable } from '@shared/models/pageable.model';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'report-disasters',
  imports: [CommonModule, LucideAngularModule, Paged],
  templateUrl: './disasters.html',
  styles: ``,
})
export class Disasters {
  private readonly disasterApi = inject(DisasterApi);

  readonly card = DisasterCard;
  readonly noContent = 'No hay desastres publicados';
  readonly pageRequest = (pageable: Pageable = {}) => this.disasterApi.getDisasters(pageable);
}
