import { BaseDisaster } from '@/report/models/disaster.model';
import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ChevronUp, Image, LucideAngularModule, TriangleAlert } from 'lucide-angular';

type Images = BaseDisaster['images'];

@Component({
  selector: 'report-images-carousel',
  imports: [CommonModule, LucideAngularModule, RouterModule],
  templateUrl: './images-carousel.html',
  styles: ``,
})
export class ImagesCarousel {
  readonly $images = input.required<Images>({ alias: 'images' });

  readonly Image = Image;
  readonly TriangleAlert = TriangleAlert;
  readonly Arrow = ChevronUp;
  readonly hideSensible: Record<number, boolean> = {};

  toggleSensible(index: number): void {
    this.hideSensible[index] = !this.hideSensible[index];
  }
}
