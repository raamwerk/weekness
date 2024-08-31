/* eslint-disable @angular-eslint/component-selector */

import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  input,
  OnDestroy,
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
export class KeenSliderComponent implements OnDestroy {
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;

  readonly options = input<KeenSliderOptions>();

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
  readonly beforeOptionsChanged = output<KeenSliderInstance>();

  private _instance?: KeenSliderInstance;

  get instance(): KeenSliderInstance {
    if (!this._instance) throw new Error('Keen Slider not yet initialized');
    return this._instance;
  }

  constructor() {
    effect(() => {
      const options = this.options();
      untracked(() => {
        if (this._instance) {
          this._instance.update(options);
        } else {
          this._instance = new KeenSlider(this.host, { ...options });
          this.registerEventHandlers();
        }
      });
    });
  }

  ngOnDestroy(): void {
    this._instance?.destroy();
    delete this._instance;
  }

  private registerEventHandlers(): void {
    for (const hook of keenSliderHooks) {
      this._instance!.on(hook, i => this[hook].emit(i));
    }
  }
}

const keenSliderHooks: Exclude<KeenSliderHooks, 'destroyed'>[] = [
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
  'beforeOptionsChanged',
];
