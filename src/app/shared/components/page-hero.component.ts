import { Component, input } from '@angular/core';

/** Shared page header: eyebrow, title, optional lead paragraph. */
@Component({
  selector: 'app-page-hero',
  template: `
    <header class="hero section">
      <div class="shell">
        <p class="eyebrow">{{ eyebrow() }}</p>
        <h1>{{ title() }}</h1>
        @if (subtitle()) {
          <p class="lead">{{ subtitle() }}</p>
        }
      </div>
    </header>
  `,
  styles: `
    .hero {
      padding-block: clamp(3.5rem, 8vw, 6rem) clamp(2rem, 4vw, 3rem);
      border-bottom: 1px solid var(--line);
    }

    h1 {
      max-width: 18ch;
    }

    .lead {
      margin-top: 1.5rem;
    }
  `,
})
export class PageHeroComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
}
