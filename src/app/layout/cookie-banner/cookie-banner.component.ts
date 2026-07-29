import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

const STORAGE_KEY = 'bs:cookie-consent';

@Component({
  selector: 'app-cookie-banner',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './cookie-banner.component.html',
  styleUrl: './cookie-banner.component.scss',
})
export class CookieBannerComponent {
  private readonly platformId = inject(PLATFORM_ID);
  readonly visible = signal(false);

  constructor() {
    if (isPlatformBrowser(this.platformId) && !localStorage.getItem(STORAGE_KEY)) {
      this.visible.set(true);
    }
  }

  decide(choice: 'accepted' | 'declined'): void {
    localStorage.setItem(STORAGE_KEY, choice);
    this.visible.set(false);
  }
}
