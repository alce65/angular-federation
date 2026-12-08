import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TimeService } from './services/time.service';

@Component({
  imports: [RouterOutlet],
  selector: 'alc-root',
  styles: [],
  template: `
    <h1>Hello, {{ title() }}</h1>
    <p>Time: {{ timeService.getTime() }}</p>

    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('shell');
  protected readonly timeService = inject(TimeService);
}
