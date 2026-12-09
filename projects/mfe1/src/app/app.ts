import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet ],
  selector: 'alc-root',
  styles: [],
  template: `
    <router-outlet />
  `,
})
export class App {

}
