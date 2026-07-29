import { animate, group, query, style, transition, trigger } from '@angular/animations';

const DURATION = '360ms cubic-bezier(0.4, 0, 0.2, 1)';
const STACKED = { position: 'absolute', top: '0', left: '0', width: '100%' };
const CLEANUP = { position: '', top: '', left: '', width: '', transform: '' };

function slide(enterFrom: string, leaveTo: string) {
  return [
    query(':enter, :leave', [style(STACKED)], { optional: true }),
    query(':enter', [style({ transform: `translateX(${enterFrom})` })], { optional: true }),
    group([
      query(':leave', [animate(DURATION, style({ transform: `translateX(${leaveTo})` }))], {
        optional: true,
      }),
      query(':enter', [animate(DURATION, style({ transform: 'translateX(0)' }))], {
        optional: true,
      }),
    ]),
    query(':enter', [style(CLEANUP)], { optional: true }),
  ];
}

/**
 * Direction-aware page transition driven by the `animIndex` route data.
 * A higher index slides forward (left), a lower index slides back (right).
 *
 * Only `:increment`/`:decrement` are declared, so nothing runs on the initial
 * render (no previous value to compare) and nothing runs when the host pins
 * the state to a constant for reduced-motion users.
 */
export const routeSlideAnimation = trigger('routeSlide', [
  transition(':increment', slide('100%', '-100%')),
  transition(':decrement', slide('-100%', '100%')),
]);
