import { TestBed } from '@angular/core/testing';

import { About } from './about';

describe('About', () => {
  it('should present the professional and where she provides care', async () => {
    await TestBed.configureTestingModule({
      imports: [About],
    }).compileComponents();

    const fixture = TestBed.createComponent(About);
    fixture.detectChanges();
    await fixture.whenStable();

    const content = fixture.nativeElement.textContent as string;
    expect(content).toContain('Adelita Duanra Arnaud é farmacêutica');
    expect(content).toContain('Fortaleza e de forma remota');
  });
});
