import { Component, input } from '@angular/core';

@Component({
  selector: 'app-method',
  imports: [],
  templateUrl: './method.html',
})
export class Method {
  embedded = input(false);
}
