import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TimeService } from './services/time.service';
import { LoadModule } from './components/load-module/load-module';
import { LoadInfo } from './components/load-info/load-info';

@Component({
  imports: [RouterOutlet, LoadInfo, LoadModule],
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
    <main class="main-container">
      <section>
        <p>Route loaded module</p>
        <router-outlet />
      </section>
      <section>
        <p>Dynamic module</p>
        <alc-load-module />
      </section>
    </main>
  `,
})
export class App {
  protected readonly title = signal('shell');
  protected readonly timeService = inject(TimeService);
}
