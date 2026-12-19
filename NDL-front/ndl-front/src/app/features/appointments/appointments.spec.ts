import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { Appointments } from './appointments';

describe('Appointments', () => {
  it('shows the current month in a correctly aligned calendar', async () => {
    await TestBed.configureTestingModule({ imports: [Appointments] }).compileComponents();
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2024, 1, 15, 12));

    try {
      const fixture = TestBed.createComponent(Appointments);
      fixture.detectChanges();
      const element = fixture.nativeElement as HTMLElement;
      const rows = element.querySelectorAll('tbody tr');
      const firstWeek = Array.from(rows[0].querySelectorAll('td'), cell => cell.textContent?.trim());
      const days = Array.from(element.querySelectorAll('tbody td'), cell => cell.textContent?.trim())
        .filter(Boolean);

      expect(element.querySelector('caption')?.textContent).toContain('fevereiro de 2024');
      expect(firstWeek).toEqual(['', '', '', '', '1', '2', '3']);
      expect(days).toHaveLength(29);
      expect(days.at(-1)).toBe('29');
      expect(element.textContent).toContain('Não representam disponibilidade real');
    } finally {
      vi.useRealTimers();
    }
  });

  it('requests a simulated appointment and clears the time when the date changes', async () => {
    await TestBed.configureTestingModule({ imports: [Appointments] }).compileComponents();
    const fixture = TestBed.createComponent(Appointments);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const request = element.querySelector<HTMLButtonElement>('.request');
    if (!request) throw new Error('Request control is missing');
    expect(request.disabled).toBe(true);
    element.querySelector<HTMLButtonElement>('td button')?.click();
    fixture.detectChanges();
    expect(request.disabled).toBe(true);
    element.querySelector<HTMLButtonElement>('.times button')?.click();
    fixture.detectChanges();
    request.click();
    fixture.detectChanges();
    expect(element.querySelector('[role="status"]')?.textContent).toContain('Solicitação simulada');
    expect(element.querySelector('[role="status"]')?.textContent).toContain('não há reserva nem pagamento confirmados');
    element.querySelectorAll<HTMLButtonElement>('td button')[1].click();
    fixture.detectChanges();
    expect(request.disabled).toBe(true);
    expect(element.querySelector('[role="status"]')?.textContent).toBe('');
  });
});
