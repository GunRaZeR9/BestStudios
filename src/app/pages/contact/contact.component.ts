import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  PLATFORM_ID,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { EmailService } from '../../core/services/email.service';
import { applyPageMeta } from '../../core/services/page-meta';
import { LOCATIONS, SITE } from '../../core/site.config';
import { PageHeroComponent } from '../../shared/components/page-hero.component';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'rateLimited';

interface OpeningRow {
  days: string;
  value: string;
}

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, TranslatePipe, PageHeroComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly email = inject(EmailService);
  private readonly translate = inject(TranslateService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly site = SITE;
  readonly location = LOCATIONS[0];
  readonly hours = this.translate.instant('contact.details.hours') as OpeningRow[];
  readonly status = signal<Status>('idle');
  readonly mapVisible = signal(false);

  private readonly mapSection = viewChild<ElementRef<HTMLElement>>('mapSection');

  /** Trusted because the URL is a compile-time constant, not user input. */
  readonly mapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    this.location.mapEmbedUrl!
  );

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    age: ['', [Validators.required, Validators.min(18), Validators.max(99)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s().-]{9,20}$/)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
    consent: [false, Validators.requiredTrue],
    // Honeypot — hidden from humans, filled in by most naive bots.
    website: [''],
  });

  constructor() {
    applyPageMeta('contact', '/contact');

    const platformId = inject(PLATFORM_ID);
    effect((onCleanup) => {
      const section = this.mapSection()?.nativeElement;
      if (!section || !isPlatformBrowser(platformId) || this.mapVisible()) {
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && this.mapVisible.set(true),
        { rootMargin: '300px' }
      );
      observer.observe(section);
      onCleanup(() => observer.disconnect());
    });
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { website, consent, ...payload } = this.form.getRawValue();
    if (website) {
      // Silently accept and drop: never tell a bot why it failed.
      this.status.set('success');
      this.form.reset();
      return;
    }

    this.status.set('sending');
    try {
      await this.email.send(payload);
      this.status.set('success');
      this.form.reset();
    } catch (error) {
      this.status.set(error instanceof Error && error.message === 'RATE_LIMITED' ? 'rateLimited' : 'error');
    }
  }

  /** True once the user has interacted and the control is still invalid. */
  showError(control: string): boolean {
    const c = this.form.get(control);
    return !!c && c.invalid && (c.touched || c.dirty);
  }
}
