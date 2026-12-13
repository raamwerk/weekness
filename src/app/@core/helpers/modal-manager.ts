import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Injectable({
  providedIn: 'root',
})
export class ModalManager {
  private readonly ngbModal = inject(NgbModal);

  readonly activeModals = toSignal(this.ngbModal.activeInstances, { initialValue: [] });
}
