import { Component, effect, viewChild, ViewContainerRef } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/native-federation';

@Component({
  imports: [],
  selector: 'alc-load-module',
  styles: ``,
  template: ` <ng-template #tpl></ng-template> `,
})
export class LoadModule {
  private readonly vcRef = viewChild('tpl', { read: ViewContainerRef });

  private readonly loadModule = effect(async () => {
    const { Mfe1HomePage } = await loadRemoteModule('mfe1', './Component');
    this.vcRef()?.createComponent(Mfe1HomePage);
  });
}
