import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { About } from '../about/about';
import { Appointments } from '../appointments/appointments';
import { Method } from '../method/method';
import { Services } from '../services/services';
import { Training } from '../training/training';
import { ScrollReveal } from '../../shared/scroll-reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, About, Training, Services, Method, Appointments, ScrollReveal],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
