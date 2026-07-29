import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { applyPageMeta } from '../../core/services/page-meta';
import { PageHeroComponent } from '../../shared/components/page-hero.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

interface Week {
  label: string;
  title: string;
  items: string[];
}

interface Pillar {
  title: string;
  body: string;
}

@Component({
  selector: 'app-training',
  imports: [RouterLink, TranslatePipe, PageHeroComponent, ScrollRevealDirective],
  templateUrl: './training.component.html',
  styleUrl: './training.component.scss',
})
export class TrainingComponent {
  private readonly translate = inject(TranslateService);

  readonly weeks = this.translate.instant('training.program.weeks') as Week[];
  readonly pillars = this.translate.instant('training.pillars') as Pillar[];

  constructor() {
    applyPageMeta('training', '/training');
  }
}
