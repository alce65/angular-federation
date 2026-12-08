import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedStore } from 'shared-lib';

@Component({
  imports: [FormsModule],
  selector: 'alc-mfe1-info',
  styles: ``,
  template: `
    <p>{{ store.getMessage() }}</p>
    <input
      type="text"
      [value]="store.getMessage()"
      (input)="store.setMessage($event.target.value)"
    />
  `,
})
export class Mfe1Info {
  protected readonly store = inject(SharedStore);
}
