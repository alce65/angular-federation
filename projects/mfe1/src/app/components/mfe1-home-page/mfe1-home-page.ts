import { Component, inject, signal } from '@angular/core';
import { Mfe1Info } from '../mfe1-info/mfe1-info';
import { TimeServiceToken } from '../../services/time.service';


@Component({
  imports: [Mfe1Info],
  selector: 'alc-mfe1-home-page',
  styles: `
  :host {
    display: block;
    padding: 1rem;
    border: 1px solid #ccc;
    background-color: #f9f9f9;
    box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.1);
  }
  `,
  template: `
    <h1>Hello, {{ title() }}</h1>
    <p>Time: {{ timeService.getTime() }}</p>
    <alc-mfe1-info />
    `,
})
export class Mfe1HomePage {
  protected readonly title = signal('mfe1');
  protected readonly timeService = inject(TimeServiceToken);
}
