import { Component, inject } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { applyPageMeta } from '../../core/services/page-meta';
import { PageHeroComponent } from '../../shared/components/page-hero.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

interface Value {
  title: string;
  body: string;
}

@Component({
  selector: 'app-about',
  imports: [TranslatePipe, PageHeroComponent, ScrollRevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  private readonly translate = inject(TranslateService);

  readonly paragraphs = this.translate.instant('about.story.paragraphs') as string[];
  readonly values = this.translate.instant('about.values') as Value[];

  constructor() {
    applyPageMeta('about', '/despre');
  }
}
