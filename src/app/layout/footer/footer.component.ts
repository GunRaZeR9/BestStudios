import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { LOCATIONS, SITE } from '../../core/site.config';
import { NAV_ITEMS } from '../header/header.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly site = SITE;
  readonly navItems = NAV_ITEMS;
  readonly mainLocation = LOCATIONS[0];
  readonly year = new Date().getFullYear();

  readonly legalLinks = [
    { key: 'cookies', route: '/politica-cookies' },
    { key: 'gdpr', route: '/gdpr' },
    { key: 'terms', route: '/termeni-conditii' },
  ];
}
