import { Component, input } from '@angular/core';

@Component({
  selector: 'app-training',
  imports: [],
  templateUrl: './training.html'
})
export class Training {
  embedded = input(false);
}
