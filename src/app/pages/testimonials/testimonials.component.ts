import { Component, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { applyPageMeta } from '../../core/services/page-meta';
import { PageHeroComponent } from '../../shared/components/page-hero.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

@Component({
  selector: 'app-testimonials',
  imports: [TranslatePipe, PageHeroComponent, ScrollRevealDirective],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent {
  private readonly translate = inject(TranslateService);

  /**
   * Static for now. When Google Reviews are wired in, swap this single
   * assignment for the service call — the template stays as-is.
   */
  readonly testimonials = this.translate.instant('testimonials.items') as Testimonial[];

  constructor() {
    applyPageMeta('testimonials', '/testimoniale');
  }
}
