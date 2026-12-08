import { Component, inject, InjectionToken, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TimeService } from './services/time.service';
import { Mfe1Info } from './components/mfe1-info/mfe1-info';


export const TimeServiceToken = new InjectionToken<{
  getTime(): number;
}>('TimeService', {
  providedIn: 'root',
  factory: () => inject(TimeService),
});

@Component({
  imports: [RouterOutlet, Mfe1Info],
  selector: 'alc-root',
  styles: [],
  template: `
    <h1>Hello, {{ title() }}</h1>
    <p>Time: {{ timeService.getTime() }}</p>
    <alc-mfe1-info/>

    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('mfe1');
  protected readonly timeService = inject(TimeServiceToken);
}
