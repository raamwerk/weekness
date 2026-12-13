// I want to make something generic that can open modals based on query params
// This should make it easy to have modals close by using the back button (by default)
// on hold for now

// import { Injectable, Type, inject } from '@angular/core';
// import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
// import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
// import { filter } from 'rxjs';
// import { instanceOf } from '../util/util';
// import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

// @Injectable({
//   providedIn: 'root',
// })
// export class ModalSpawner {
//   private readonly route = inject(ActivatedRoute);
//   private readonly router = inject(Router);
//   private readonly ngbModal = inject(NgbModal);

//   private readonly activeModals = toSignal(this.ngbModal.activeInstances, { initialValue: []});

//   constructor() {
//     this.router.events
//       .pipe(filter(instanceOf(NavigationEnd)), takeUntilDestroyed())
//       .subscribe(this.onNavigationEnd.bind(this));
//   }

//   private onNavigationEnd(event: NavigationEnd): void {
//     const qpm = this.route.snapshot.queryParamMap;
//     const modalsInQuery = qpm.getAll('modal');
//     const activeModals = this.activeModals();
//     activeModals.forEach(ref => ref.)

//   }
// }
