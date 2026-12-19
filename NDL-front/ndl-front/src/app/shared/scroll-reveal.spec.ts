import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { ScrollReveal } from './scroll-reveal';

@Component({
  imports: [ScrollReveal],
  template: '<section appScrollReveal><button>Content</button></section>'
})
class RevealHost {}

describe('ScrollReveal', () => {
  afterEach(() => vi.unstubAllGlobals());

  function observerSetup(reduced = false) {
    let notify = (_entries: { isIntersecting: boolean }[]) => {};
    const disconnect = vi.fn();
    const observe = vi.fn();
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: typeof notify) { notify = callback; }
      observe = observe;
      disconnect = disconnect;
    });
    vi.stubGlobal('matchMedia', () => ({
      matches: reduced, addEventListener: vi.fn(), removeEventListener: vi.fn()
    }));
    return { intersect: () => notify([{ isIntersecting: true }]), disconnect, observe };
  }

  it('fades in once on intersection and disconnects observation', async () => {
    const observer = observerSetup();
    const fixture = TestBed.createComponent(RevealHost);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const section = (fixture.nativeElement as HTMLElement).querySelector('section');
    expect(section?.style.opacity).toBe('0');
    observer.intersect();
    fixture.detectChanges();
    expect(section?.style.opacity).toBe('1');
    expect(section?.style.transition).toContain('opacity 600ms');
    expect(observer.disconnect).toHaveBeenCalled();
    fixture.destroy();
  });

  it('reveals focused content immediately for keyboard navigation', async () => {
    observerSetup();
    const fixture = TestBed.createComponent(RevealHost);
    fixture.detectChanges();
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector('button')?.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    fixture.detectChanges();
    expect(element.querySelector('section')?.style.opacity).toBe('1');
  });

  it('keeps content visible without animation when reduced motion is enabled', async () => {
    const observer = observerSetup(true);
    const fixture = TestBed.createComponent(RevealHost);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const section = (fixture.nativeElement as HTMLElement).querySelector('section');
    expect(section?.style.opacity).toBe('1');
    expect(section?.style.transition).toBe('none');
    expect(observer.observe).not.toHaveBeenCalled();
  });

  it('keeps content visible when intersection observation is unavailable', async () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    const fixture = TestBed.createComponent(RevealHost);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('section')?.style.opacity).toBe('1');
  });
});
