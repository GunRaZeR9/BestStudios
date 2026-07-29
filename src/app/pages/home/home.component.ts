import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { applyPageMeta } from '../../core/services/page-meta';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

interface Stat {
  value: string;
  label: string;
}

interface Preview {
  /** Translation namespace under `home.` */
  key: string;
  route: string;
  image: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, TranslatePipe, ScrollRevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly translate = inject(TranslateService);

  readonly stats = this.translate.instant('home.stats') as Stat[];

  readonly previews: Preview[] = [
    { key: 'aboutPreview', route: '/despre', image: 'images/previews/about.svg' },
    { key: 'studioPreview', route: '/studio', image: 'images/previews/studio.svg' },
    { key: 'trainingPreview', route: '/training', image: 'images/previews/training.svg' },
    {
      key: 'testimonialsPreview',
      route: '/testimoniale',
      image: 'images/previews/testimonials.svg',
    },
    { key: 'contactPreview', route: '/contact', image: 'images/previews/contact.svg' },
  ];

  constructor() {
    applyPageMeta('home', '/');
  }
}
