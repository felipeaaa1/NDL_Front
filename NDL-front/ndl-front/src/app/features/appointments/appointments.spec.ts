import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { Appointments } from './appointments';

describe('Appointments', () => {
  const originalScrollIntoView = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollIntoView');
  let scrollIntoView: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    scrollIntoView = vi.fn();
    Object.defineProperty(Element.prototype, 'scrollIntoView', {
      configurable: true, writable: true, value: scrollIntoView,
    });
  });

  afterEach(() => {
    if (originalScrollIntoView) {
      Object.defineProperty(Element.prototype, 'scrollIntoView', originalScrollIntoView);
    } else {
      Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
    }
  });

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
      expect(element.textContent).toContain('janelas de disponibilidade demonstrativas de duas horas');
      expect(element.textContent).toContain('A consulta tem duração de 90 minutos.');
      expect(element.textContent).toContain('Será cobrado 30% do valor da consulta (R$ 105,00), no ato do agendamento, não reembolsável.');
      expect(element.textContent).toContain('Este site ainda não cobra');
      expect(element.textContent).toContain('agendamentos somente via Whatsapp por enquanto.');
    } finally {
      vi.useRealTimers();
    }
  });

  it('asks for a date and time when requesting with an incomplete selection', async () => {
    await TestBed.configureTestingModule({ imports: [Appointments] }).compileComponents();
    const fixture = TestBed.createComponent(Appointments);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const request = element.querySelector<HTMLButtonElement>('.request');
    if (!request) throw new Error('Request control is missing');

    expect(request.disabled).toBe(false);
    request.click();
    fixture.detectChanges();

    expect(element.querySelector('[role="status"]')?.textContent?.trim())
      .toBe('Selecione uma data e um horário demonstrativos.');
    expect(element.querySelector('[aria-pressed="true"]')).toBeNull();

    element.querySelector<HTMLButtonElement>('td button')?.click();
    fixture.detectChanges();
    request.click();
    fixture.detectChanges();

    expect(element.querySelector('[role="status"]')?.textContent?.trim())
      .toBe('Selecione uma data e um horário demonstrativos.');
  });

  it('shows the same message with a selection and preserves selection until the date changes', async () => {
    await TestBed.configureTestingModule({ imports: [Appointments] }).compileComponents();
    const fixture = TestBed.createComponent(Appointments);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const request = element.querySelector<HTMLButtonElement>('.request');
    if (!request) throw new Error('Request control is missing');

    expect(element.querySelector('.times')).toBeNull();
    element.querySelector<HTMLButtonElement>('td button')?.click();
    fixture.detectChanges();
    const times = element.querySelectorAll<HTMLButtonElement>('.times button');
    expect(Array.from(times, time => time.textContent?.trim())).toEqual(['10:00–12:00', '14:00–16:00', '18:00–20:00']);
    expect(element.querySelector('.times')?.getAttribute('aria-label')).toBe('Janelas de disponibilidade demonstrativas');
    expect(Array.from(times, time => time.getAttribute('aria-pressed'))).toEqual(['false', 'false', 'false']);
    for (const time of times) {
      time.click();
      fixture.detectChanges();
      expect(time.getAttribute('aria-pressed')).toBe('true');
      expect(element.querySelectorAll('.times button[aria-pressed="true"]')).toHaveLength(1);
    }
    const firstTime = element.querySelector<HTMLButtonElement>('.times button');
    if (!firstTime) throw new Error('Time control is missing');
    firstTime.click();
    fixture.detectChanges();
    expect(firstTime.getAttribute('aria-pressed')).toBe('true');

    expect(request.disabled).toBe(false);
    request.click();
    fixture.detectChanges();

    expect(element.querySelector('[role="status"]')?.textContent?.trim())
      .toBe('Funcionalidade em construção. Por favor, entre em contato pelo WhatsApp.');
    expect(element.querySelector<HTMLButtonElement>('td button[aria-pressed="true"]')).not.toBeNull();
    expect(element.querySelector<HTMLButtonElement>('.times button[aria-pressed="true"]')?.textContent?.trim())
      .toBe(firstTime.textContent?.trim());

    element.querySelectorAll<HTMLButtonElement>('td button')[1].click();
    fixture.detectChanges();
    expect(element.querySelectorAll('.times button')).toHaveLength(3);
    expect(element.querySelector<HTMLButtonElement>('.times button[aria-pressed="true"]')).toBeNull();
    expect(element.querySelector('[role="status"]')?.textContent?.trim()).toBe('');

    element.querySelector<HTMLButtonElement>('.times button')?.click();
    fixture.detectChanges();
    request.click();
    fixture.detectChanges();
    expect(element.querySelector('[role="status"]')?.textContent?.trim())
      .toBe('Funcionalidade em construção. Por favor, entre em contato pelo WhatsApp.');
  });

  it('scrolls to the times only on the first date choice without moving focus or selecting a time', async () => {
    await TestBed.configureTestingModule({ imports: [Appointments] }).compileComponents();
    const fixture = TestBed.createComponent(Appointments);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const days = element.querySelectorAll<HTMLButtonElement>('td button');
    const document = element.ownerDocument;

    days[0].focus();
    const focus = vi.spyOn(HTMLButtonElement.prototype, 'focus');
    days[0].click();
    expect(document.activeElement).toBe(days[0]);
    expect(element.querySelector('.times')).toBeNull();

    fixture.detectChanges();
    const times = element.querySelectorAll<HTMLButtonElement>('.times button');
    expect(document.activeElement).toBe(days[0]);
    expect(focus).not.toHaveBeenCalled();
    focus.mockRestore();
    expect(scrollIntoView).toHaveBeenCalledOnce();
    expect(scrollIntoView.mock.contexts[0]).toBe(element.querySelector('.times'));
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: 'instant', block: 'start', inline: 'nearest',
    });
    expect(days[0].getAttribute('aria-pressed')).toBe('true');
    expect(times[0].className).toBe('');
    expect(Array.from(times, time => time.getAttribute('aria-pressed'))).toEqual(['false', 'false', 'false']);

    days[1].focus();
    days[1].click();
    fixture.detectChanges();
    expect(document.activeElement).toBe(days[1]);
    expect(scrollIntoView).toHaveBeenCalledOnce();
    expect(days[0].getAttribute('aria-pressed')).toBe('false');
    expect(days[1].getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelector('.times button[aria-pressed="true"]')).toBeNull();

    times[1].focus();
    times[1].click();
    fixture.detectChanges();
    expect(document.activeElement).toBe(times[1]);
    expect(times[1].getAttribute('aria-pressed')).toBe('true');

    days[2].focus();
    days[2].click();
    fixture.detectChanges();
    expect(document.activeElement).toBe(days[2]);
    expect(scrollIntoView).toHaveBeenCalledOnce();
    expect(days[2].getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelector('.times button[aria-pressed="true"]')).toBeNull();
  });

  it('does not scroll if another date is chosen before the first render', async () => {
    await TestBed.configureTestingModule({ imports: [Appointments] }).compileComponents();
    const fixture = TestBed.createComponent(Appointments);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const days = element.querySelectorAll<HTMLButtonElement>('td button');

    days[0].focus();
    days[0].click();
    days[1].focus();
    days[1].click();
    fixture.detectChanges();

    expect(element.ownerDocument.activeElement).toBe(days[1]);
    expect(days[1].getAttribute('aria-pressed')).toBe('true');
    expect(element.querySelectorAll('.times button')).toHaveLength(3);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it('allows normal focus and selection on a time after the initial scroll', async () => {
    await TestBed.configureTestingModule({ imports: [Appointments] }).compileComponents();
    const fixture = TestBed.createComponent(Appointments);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('td button')?.click();
    fixture.detectChanges();
    const firstTime = element.querySelector<HTMLButtonElement>('.times button');
    if (!firstTime) throw new Error('Time control is missing');

    firstTime.focus();
    expect(element.ownerDocument.activeElement).toBe(firstTime);
    expect(firstTime.getAttribute('aria-pressed')).toBe('false');
    firstTime.click();
    fixture.detectChanges();
    expect(firstTime.getAttribute('aria-pressed')).toBe('true');
    expect(scrollIntoView).toHaveBeenCalledOnce();
  });

  it('cancels the pending scroll when the user interacts before rendering', async () => {
    await TestBed.configureTestingModule({ imports: [Appointments] }).compileComponents();
    const fixture = TestBed.createComponent(Appointments);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const day = element.querySelector<HTMLButtonElement>('td button');
    if (!day) throw new Error('Day control is missing');
    day.focus();
    day.click();
    element.ownerDocument.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    fixture.detectChanges();

    expect(element.ownerDocument.activeElement).toBe(day);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it('cancels pending scroll on destruction and restarts the rule in a new component', async () => {
    await TestBed.configureTestingModule({ imports: [Appointments] }).compileComponents();
    const fixture = TestBed.createComponent(Appointments);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const firstDay = element.querySelector<HTMLButtonElement>('td button');
    if (!firstDay) throw new Error('Day control is missing');
    firstDay.click();
    fixture.destroy();

    const nextFixture = TestBed.createComponent(Appointments);
    nextFixture.detectChanges();
    const nextElement = nextFixture.nativeElement as HTMLElement;
    expect(scrollIntoView).not.toHaveBeenCalled();

    const nextDay = nextElement.querySelector<HTMLButtonElement>('td button');
    if (!nextDay) throw new Error('Day control is missing');
    nextDay.focus();
    nextDay.click();
    nextFixture.detectChanges();

    expect(nextElement.ownerDocument.activeElement).toBe(nextDay);
    expect(scrollIntoView).toHaveBeenCalledOnce();
    expect(nextElement.querySelector('.times button[aria-pressed="true"]')).toBeNull();
  });
});
