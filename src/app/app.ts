import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { CookieBannerComponent } from './layout/cookie-banner/cookie-banner.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';
import { routeSlideAnimation } from './shared/animations/route-slide';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslatePipe, HeaderComponent, FooterComponent, CookieBannerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  animations: [routeSlideAnimation],
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);

  /**
   * Locked in at startup: pinning the state to a constant means `:increment`
   * and `:decrement` can never match, which is how reduced-motion users get no
   * page slide at all (WCAG 2.3.3).
   */
  private readonly reduceMotion =
    !isPlatformBrowser(this.platformId) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Must stay a pure read of the outlet — returning anything that changes
   * between change-detection passes triggers NG0100.
   */
  animationState(outlet: RouterOutlet): number {
    if (this.reduceMotion) {
      return 0;
    }
    return (outlet.activatedRouteData['animIndex'] as number) ?? 0;
  }
}
