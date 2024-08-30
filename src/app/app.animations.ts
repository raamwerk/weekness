import { animate, group, query, style, transition, trigger } from '@angular/animations';

export const APP_ANIMATIONS = [
  trigger('pageSlide', [
    transition(
      (a, b) => Number(a) < Number(b),
      [
        query(':enter, :leave', style({ position: 'absolute', inset: '0 0', width: '100%' }), {
          optional: true,
        }),
        group([
          query(
            ':enter',
            [
              style({ transform: 'translateX(100%)' }),
              animate('0.222s ease-in-out', style({ transform: 'translateX(0%)' })),
            ],
            { optional: true },
          ),
          query(
            ':leave',
            [
              style({ transform: 'translateX(0%)' }),
              animate('0.222s ease-in-out', style({ transform: 'translateX(-100%)' })),
            ],
            { optional: true },
          ),
        ]),
      ],
    ),
    transition(
      (a, b) => Number(a) > Number(b),
      [
        query(':enter, :leave', style({ position: 'absolute', inset: '0 0', width: '100%' }), {
          optional: true,
        }),
        group([
          query(
            ':enter',
            [
              style({ transform: 'translateX(-100%)' }),
              animate('0.222s ease-in-out', style({ transform: 'translateX(0%)' })),
            ],
            { optional: true },
          ),
          query(
            ':leave',
            [
              style({ transform: 'translateX(0%)' }),
              animate('0.222s ease-in-out', style({ transform: 'translateX(100%)' })),
            ],
            { optional: true },
          ),
        ]),
      ],
    ),
  ]),
];
