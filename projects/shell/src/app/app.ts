import { Component, inject, signal } from '@angular/core';
import { TimeService } from './services/time.service';
import { LoadInfo } from './components/load-info/load-info';
import { RouterOutlet } from '@angular/router';


@Component({
  imports: [LoadInfo, RouterOutlet],
  selector: 'alc-root',
  styles: `
    .main-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    section {
      border: 1px solid black;
      padding: 1rem;
    }
  `,
  template: `
    <h1>Hello, {{ title() }}</h1>
    <p>Time: {{ timeService.getTime() }}</p>
    <alc-load-info />
    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('shell');
  protected readonly timeService = inject(TimeService);
}
