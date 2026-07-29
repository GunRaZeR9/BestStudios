import { Component, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { ScrollRevealDirective } from '../../../shared/directives/scroll-reveal.directive';

interface Facility {
  title: string;
  body: string;
}

@Component({
  selector: 'app-premium-facilities',
  imports: [TranslatePipe, ScrollRevealDirective],
  templateUrl: './premium-facilities.component.html',
  styleUrl: './premium-facilities.component.scss',
})
export class PremiumFacilitiesComponent {
  private readonly translate = inject(TranslateService);

  readonly facilities = this.translate.instant('studio.premiumFacilities.items') as Facility[];
  readonly tags = this.translate.instant('studio.premiumFacilities.tags') as string[];
}
