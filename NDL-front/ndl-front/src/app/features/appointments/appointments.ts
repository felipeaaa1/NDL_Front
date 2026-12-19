import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-appointments',
  imports: [],
  templateUrl: './appointments.html',
  styleUrl: './appointments.scss',
})
export class Appointments {
  embedded = input(false);

  private readonly today = new Date();
  readonly month = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' })
    .format(this.today);
  readonly weeks = this.createWeeks();
  readonly selectedDay = signal<number | null>(null);
  readonly selectedTime = signal('');
  readonly status = signal('');
  readonly times = ['09:00', '14:00', '16:00'];

  selectDay(day: number) {
    this.selectedDay.set(day);
    this.selectedTime.set('');
    this.status.set('');
  }

  selectTime(time: string) {
    this.selectedTime.set(time);
    this.status.set('');
  }

  request() {
    if (!this.selectedDay() || !this.selectedTime()) {
      this.status.set('Selecione uma data e um horário demonstrativos.');
      return;
    }
    this.status.set(`Solicitação simulada para ${this.selectedDay()} de ${this.month}, às ${this.selectedTime()}. Serviço em desenvolvimento, favor entrar em contato via whatsapp.`);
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
