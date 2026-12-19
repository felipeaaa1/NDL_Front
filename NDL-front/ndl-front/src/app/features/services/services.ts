import { Component, input } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html'
})
export class Services {
  embedded = input(false);
}
