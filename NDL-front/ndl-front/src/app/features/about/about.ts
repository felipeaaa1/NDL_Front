import { Component, input } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html'
})
export class About {
  embedded = input(false);
}
