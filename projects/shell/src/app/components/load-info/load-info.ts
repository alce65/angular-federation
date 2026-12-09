import { Component, signal, viewChild, ViewContainerRef } from '@angular/core';
import { ShellInfo } from '../shell-info/shell-info';

@Component({
  imports: [],
  selector: 'alc-load-info',
  styles: `
    :host {
      display: block;
      margin-bottom: 1rem;
    }
  `,
  template: `
    <p>Dynamics components</p>
    <button (click)="loadInfoComponent()" [disabled]="isLoaded()">Load component</button>
    <button (click)="removeInfoComponent()" [disabled]="!isLoaded()">Remove components</button>
    <ng-template #tpl></ng-template>
  `,
})
export class LoadInfo {
  private readonly vcRef = viewChild('tpl', { read: ViewContainerRef });
  private readonly isLoaded = signal(false);

  async loadInfoComponent() {
    this.vcRef()?.createComponent(ShellInfo);
    this.isLoaded.set(true);
  }

  removeInfoComponent() {
    this.vcRef()?.clear();
    this.isLoaded.set(false);
  }
}
