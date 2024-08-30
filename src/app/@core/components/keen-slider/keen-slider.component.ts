/* eslint-disable @angular-eslint/component-selector */

import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  input,
  output,
  untracked,
  ViewEncapsulation,
} from '@angular/core';
import KeenSlider, { KeenSliderHooks, KeenSliderInstance, KeenSliderOptions } from 'keen-slider';

@Component({
  selector: 'keen-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './keen-slider.component.html',
  styleUrl: './keen-slider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: `keen-slider`,
  },
})
export class KeenSliderComponent {
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  readonly options = input<KeenSliderOptions>();

  // readonly index = model(0);

  readonly created = output<KeenSliderInstance>();
  readonly animationEnded = output<KeenSliderInstance>();
  readonly animationStarted = output<KeenSliderInstance>();
  readonly animationStopped = output<KeenSliderInstance>();
  readonly slideChanged = output<KeenSliderInstance>();
  readonly detailsChanged = output<KeenSliderInstance>();
  readonly optionsChanged = output<KeenSliderInstance>();
  readonly updated = output<KeenSliderInstance>();
  readonly dragged = output<KeenSliderInstance>();
  readonly dragEnded = output<KeenSliderInstance>();
  readonly dragStarted = output<KeenSliderInstance>();
  readonly dragChecked = output<KeenSliderInstance>();
  readonly destroyed = output<KeenSliderInstance>();
  readonly beforeOptionsChanged = output<KeenSliderInstance>();

  private _instance?: KeenSliderInstance;

  get instance(): KeenSliderInstance {
    if (!this._instance) throw new Error('Keen Slider not yet initialized');
    return this._instance;
  }

  constructor() {
    effect(onDestroy => {
      const options = this.options();
      untracked(() => {
        if (this._instance) {
          // this._instance.update(options, this.index());
        } else {
          this._instance = new KeenSlider(this.host, { ...options /*initial: this.index()*/ });
          this.registerEventHandlers();
        }
      });
      onDestroy(() => this._instance?.destroy());
    });
    // effect(() => {
    //   const index = this.index();
    //   untracked(() => {
    //     if (this._instance && this._instance.track.details.rel !== index) {
    //       this._instance.moveToIdx(index);
    //     }
    //   });
    // });
    // outputToObservable(this.slideChanged)
    //   .pipe(takeUntilDestroyed())
    //   .subscribe((i) => this.index.set(i.track.details.rel));
  }

  private registerEventHandlers(): void {
    for (const hook of keenSliderHooks) {
      this._instance!.on(hook, i => this[hook].emit(i));
    }
  }
}

const keenSliderHooks: KeenSliderHooks[] = [
  'created',
  'animationEnded',
  'animationStarted',
  'animationStopped',
  'slideChanged',
  'detailsChanged',
  'optionsChanged',
  'updated',
  'dragged',
  'dragEnded',
  'dragStarted',
  'dragChecked',
  'destroyed',
  'beforeOptionsChanged',
];
