import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, effect, inject, input, output, viewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';

import { SITE, StudioLocation } from '../../../core/site.config';

/**
 * Built on the native `<dialog>` element: the browser supplies the focus trap,
 * Esc-to-close and focus restoration, so none of that is re-implemented here.
 */
@Component({
  selector: 'app-location-modal',
  imports: [TranslatePipe],
  templateUrl: './location-modal.component.html',
  styleUrl: './location-modal.component.scss',
})
export class LocationModalComponent {
  readonly location = input<StudioLocation | null>(null);
  readonly closed = output<void>();

  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private readonly sanitizer = inject(DomSanitizer);
  private readonly document = inject(DOCUMENT);

  readonly site = SITE;

  constructor() {
    effect(() => {
      const el = this.dialogRef()?.nativeElement;
      if (!el) {
        return;
      }
      const open = !!this.location();
      if (open && !el.open) {
        el.showModal();
      } else if (!open && el.open) {
        el.close();
      }
      this.document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  /** URLs come from `site.config.ts`, never from user input. */
  mapUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  /** Clicks land on the dialog itself only when they hit the backdrop. */
  onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialogRef()?.nativeElement) {
      this.closed.emit();
    }
  }
}
