import { Genocide as GenocideModel } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import {
  Calendar,
  FileText,
  Image,
  LucideAngularModule,
  MapPin,
  TriangleAlert,
} from 'lucide-angular';

@Component({
  selector: 'detailed-genocide',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './genocide.html',
  styles: ``,
})
export class Genocide {
  readonly details = input.required<GenocideModel['details']>();

  readonly Alert = TriangleAlert;
  readonly Calendar = Calendar;
  readonly MapPin = MapPin;
  readonly FileText = FileText;
  readonly Image = Image;
}
