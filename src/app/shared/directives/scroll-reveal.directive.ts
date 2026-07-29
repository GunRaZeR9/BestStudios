import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  input,
} from '@angular/core';

/**
 * Fades an element up when it scrolls into view. Pairs with the `.sr` /
 * `.sr.visible` rules in styles.scss.
 *
 * Prerendered HTML must never ship elements stuck at opacity 0, so on the
 * server (and under reduced-motion) the element is marked visible immediately.
 */
@Directive({
  selector: '[scrollReveal]',
  host: { class: 'sr' },
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  readonly delay = input(0);

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const node = this.el.nativeElement as HTMLElement;

    if (!isPlatformBrowser(this.platformId)) {
      node.classList.add('visible');
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.classList.add('visible');
      return;
    }

    if (this.delay()) {
      node.style.setProperty('--sr-delay', `${this.delay()}ms`);
    }

    // Above-the-fold content must not wait on the observer callback — that can
    // be delayed by long tasks and would push out LCP.
    if (node.getBoundingClientRect().top < window.innerHeight) {
      node.style.transition = 'none';
      node.classList.add('visible');
      requestAnimationFrame(() => requestAnimationFrame(() => (node.style.transition = '')));
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          this.observer?.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
