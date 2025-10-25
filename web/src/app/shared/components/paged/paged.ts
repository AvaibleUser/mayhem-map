import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input, output, signal, Type } from '@angular/core';
import { Page, Pageable } from '@shared/models/pageable.model';
import { AlertStore } from '@shared/stores/alert-store';
import { ChevronLeft, ChevronRight, LucideAngularModule } from 'lucide-angular';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-paged',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './paged.html',
  styles: ``,
})
export class Paged<T extends object, R = unknown> {
  private readonly alertStore = inject(AlertStore);

  readonly pageLoaded = output<number>();

  readonly card = input.required<Type<R>>();
  readonly noContent = input.required<string>();
  readonly pageRequest =
    input.required<(pageable: Pageable) => Observable<Page<T & { _id: string }>>>();

  readonly currentPage = signal<number>(0);

  readonly Previous = ChevronLeft;
  readonly Next = ChevronRight;

  page?: Page<T & { _id: string }>;
  loading = false;

  constructor() {
    effect(() => {
      this.loadPage(this.currentPage());
    });
  }

  isLastPage(): boolean {
    return this.page!.number <= this.page!.totalPages - 1;
  }

  isFirstPage(): boolean {
    return this.page!.number <= 0;
  }

  onPrevious(): void {
    if (!this.isFirstPage()) {
      this.currentPage.update((p) => p - 1);
    }
  }

  onNext(): void {
    if (!this.isLastPage()) {
      this.currentPage.update((p) => p + 1);
    }
  }

  loadPage(page: number): void {
    this.loading = true;
    this.pageRequest()({ page, size: 6 }).subscribe({
      next: (page) => {
        this.page = page;
        this.loading = false;
        this.pageLoaded.emit(page.number);
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        console.error(error);
        this.alertStore.addAlert({
          type: 'error',
          message: 'Error al cargar la página',
        });
      },
    });
  }
}
