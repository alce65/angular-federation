import { Component, inject } from '@angular/core';
import { SharedStore } from 'shared-lib';

@Component({
  imports: [],
  selector: 'alc-shell-info',
  styles: ``,
  template: `
    <p>Shell info</p>
    <p>{{ store.getMessage() }}</p>
    `,
})
export class ShellInfo {
  readonly store = inject(SharedStore);
}
