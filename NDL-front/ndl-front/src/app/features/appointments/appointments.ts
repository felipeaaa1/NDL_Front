import {
  afterNextRender, AfterRenderRef, Component, ElementRef, HostListener, inject, Injector, input, signal, viewChild,
} from '@angular/core';

@Component({
  selector: 'app-appointments',
  imports: [],
  templateUrl: './appointments.html',
  styleUrl: './appointments.scss',
})
export class Appointments {
  embedded = input(false);

  private readonly injector = inject(Injector);
  private readonly timesGroup = viewChild<ElementRef<HTMLElement>>('timesGroup');
  private hasSelectedDay = false;
  private pendingTimeScroll?: AfterRenderRef;
  private readonly today = new Date();
  readonly month = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' })
    .format(this.today);
  readonly weeks = this.createWeeks();
  readonly selectedDay = signal<number | null>(null);
  readonly selectedTime = signal('');
  readonly status = signal('');
  readonly times = ['10:00–12:00', '14:00–16:00', '18:00–20:00'];

  selectDay(day: number) {
    this.selectedDay.set(day);
    this.selectedTime.set('');
    this.status.set('');

    if (!this.hasSelectedDay) {
      this.hasSelectedDay = true;
      this.pendingTimeScroll = afterNextRender({
        write: () => {
          this.pendingTimeScroll = undefined;
          this.timesGroup()?.nativeElement.scrollIntoView({
            behavior: 'instant', block: 'start', inline: 'nearest',
          });
        },
      }, { injector: this.injector });
    } else {
      this.cancelTimeScroll();
    }
  }

  selectTime(time: string) {
    this.cancelTimeScroll();
    this.selectedTime.set(time);
    this.status.set('');
  }

  @HostListener('document:pointerdown')
  @HostListener('document:keydown')
  cancelTimeScroll() {
    this.pendingTimeScroll?.destroy();
    this.pendingTimeScroll = undefined;
  }

  request() {
    if (!this.selectedDay() || !this.selectedTime()) {
      this.status.set('Selecione uma data e um horário demonstrativos.');
      return;
    }
    this.status.set('Funcionalidade em construção. Por favor, entre em contato pelo WhatsApp.');  
  }

  private createWeeks(): (number | null)[][] {
    const year = this.today.getFullYear();
    const month = this.today.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (number | null)[] = Array.from({ length: firstWeekday }, () => null);

    for (let day = 1; day <= daysInMonth; day++) cells.push(day);
    while (cells.length % 7 !== 0) cells.push(null);

    const weeks: (number | null)[][] = [];
    for (let index = 0; index < cells.length; index += 7) {
      weeks.push(cells.slice(index, index + 7));
    }
    return weeks;
  }
}
