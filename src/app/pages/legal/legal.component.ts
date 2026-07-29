import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

import { PageKey, applyPageMeta } from '../../core/services/page-meta';

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

/** One component serves all three legal routes; `legalKey` selects the content. */
@Component({
  selector: 'app-legal',
  templateUrl: './legal.component.html',
  styleUrl: './legal.component.scss',
})
export class LegalComponent {
  private readonly translate = inject(TranslateService);
  private readonly route = inject(ActivatedRoute).snapshot;
  private readonly key = this.route.data['legalKey'] as PageKey;

  readonly title = this.translate.instant(`legal.${this.key}.title`) as string;
  readonly intro = this.translate.instant(`legal.${this.key}.intro`) as string;
  readonly sections = this.translate.instant(`legal.${this.key}.sections`) as LegalSection[];
  readonly lastUpdatedLabel = this.translate.instant('legal.lastUpdated') as string;
  readonly lastUpdated = this.translate.instant('legal.lastUpdatedValue') as string;
  readonly draftNotice = this.translate.instant('legal.draftNotice') as string;

  constructor() {
    applyPageMeta(this.key, `/${this.route.routeConfig!.path!}`);
  }
}
