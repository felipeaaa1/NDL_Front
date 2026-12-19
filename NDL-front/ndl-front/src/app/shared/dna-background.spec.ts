import { TestBed } from '@angular/core/testing';
import { DnaBackground } from './dna-background';

describe('DnaBackground', () => {
  it('renders decorative DNA without a pause control or keyboard focus', () => {
    const fixture = TestBed.createComponent(DnaBackground);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const dna = element.querySelector('svg');
    if (!dna) throw new Error('Decorative DNA is missing');
    expect(dna.getAttribute('aria-hidden')).toBe('true');
    expect(dna.getAttribute('focusable')).toBe('false');
    expect(element.querySelector('button')).toBeNull();
  });
});
