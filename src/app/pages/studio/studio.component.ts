import { Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { applyPageMeta } from '../../core/services/page-meta';
import { LOCATIONS, StudioLocation } from '../../core/site.config';
import { PageHeroComponent } from '../../shared/components/page-hero.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { LocationCardComponent } from './location-card/location-card.component';
import { LocationModalComponent } from './location-modal/location-modal.component';
import { PremiumFacilitiesComponent } from './premium-facilities/premium-facilities.component';

@Component({
  selector: 'app-studio',
  imports: [
    TranslatePipe,
    PageHeroComponent,
    PremiumFacilitiesComponent,
    LocationCardComponent,
    LocationModalComponent,
    ScrollRevealDirective,
  ],
  templateUrl: './studio.component.html',
  styleUrl: './studio.component.scss',
})
export class StudioComponent {
  readonly locations = LOCATIONS;
  readonly selected = signal<StudioLocation | null>(null);

  constructor() {
    applyPageMeta('studio', '/studio');
  }
}
