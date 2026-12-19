import { afterNextRender, DestroyRef, Directive, ElementRef, HostListener, inject, signal } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  host: {
    '[style.opacity]': 'hidden() ? 0 : 1',
    '[style.transition]': 'hidden() || reducedMotion() ? "none" : "opacity 600ms ease"'
  }
})
export class ScrollReveal {
  private readonly element: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private observer?: IntersectionObserver;
  readonly hidden = signal(false);
  readonly reducedMotion = signal(false);

  constructor() {
    afterNextRender(() => {
      const element = this.element.nativeElement;
      const view = element.ownerDocument.defaultView;
      if (!view?.IntersectionObserver) return;
      const preference = view.matchMedia('(prefers-reduced-motion: reduce)');
      this.reducedMotion.set(preference.matches);
      const onPreferenceChange = () => {
        this.reducedMotion.set(preference.matches);
        if (preference.matches) this.reveal();
      };
      preference.addEventListener('change', onPreferenceChange);
      this.destroyRef.onDestroy(() => preference.removeEventListener('change', onPreferenceChange));
      if (preference.matches || element.contains(element.ownerDocument.activeElement)) return;

      this.observer = new view.IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) this.reveal();
      }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
      this.hidden.set(true);
      this.observer.observe(element);
    });
    this.destroyRef.onDestroy(() => this.observer?.disconnect());
  }

  @HostListener('focusin')
  reveal() {
    this.hidden.set(false);
    this.observer?.disconnect();
  }
}
