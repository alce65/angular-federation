import { Component, inject, InjectionToken, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TimeService } from './services/time.service';


export const TimeServiceToken = new InjectionToken<{
  getTime(): number;
}>('TimeService', {
  providedIn: 'root',
  factory: () => inject(TimeService),
});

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
  protected readonly title = signal('mfe1');
  protected readonly timeService = inject(TimeServiceToken);
}
