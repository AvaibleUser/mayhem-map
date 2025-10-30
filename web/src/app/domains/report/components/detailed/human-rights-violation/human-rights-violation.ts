import {
  HumanRightsViolation as HumanRightsViolationModel,
  HumanRightsViolationSubtype as Subtype,
} from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import {
  Calendar,
  FileText,
  LucideAngularModule,
  MapPin,
  MessageCircle,
  Package,
  Scale,
  User,
} from 'lucide-angular';

const types: Record<Subtype, string> = {
  ASSASSINATION: 'Asesinato',
  DISAPPEARANCE: 'Desaparición',
  DETENTION: 'Detención',
};

@Component({
  selector: 'detailed-human-rights-violation',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './human-rights-violation.html',
  styles: ``,
})
export class HumanRightsViolation {
  readonly details = input.required<HumanRightsViolationModel['details']>();

  readonly User = User;
  readonly Calendar = Calendar;
  readonly MapPin = MapPin;
  readonly FileText = FileText;
  readonly Scale = Scale;
  readonly Package = Package;
  readonly MessageCircle = MessageCircle;

  getViolationTypeText(type: Subtype): string {
    return types[type] || type;
  }
}
