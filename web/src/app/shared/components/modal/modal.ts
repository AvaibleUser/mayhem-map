import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { ModalStore } from '@shared/stores/modal-store';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'app-modal',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './modal.html',
})
export class Modal implements OnInit, OnDestroy {
  private readonly modalStore = inject(ModalStore);

  readonly Close = X;

  modalRef = viewChild.required<ElementRef<HTMLDialogElement>>('modal');
  closeButtonRef = viewChild.required<ElementRef<HTMLButtonElement>>('closeButton');
  content = viewChild.required<ViewContainerRef>('content');

  ngOnInit() {
    this.modalStore.setModalCallback(
      async (loadComponent, bindings) => {
        this.content().clear();
        this.content().createComponent(await loadComponent(), { bindings });
        this.modalRef().nativeElement.showModal();
      },
      (callback) => {
        this.content().clear();
        this.closeButtonRef().nativeElement.click();
        callback?.();
      }
    );
  }

  ngOnDestroy() {
    this.modalStore.setModalCallback(undefined, undefined);
  }
}
