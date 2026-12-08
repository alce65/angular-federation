import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';
import { TimeService } from './services/time.service';
import { Type, InjectionToken } from '@angular/core';

interface Mfe1Module {
  App: Type<unknown>;
  TimeServiceToken: InjectionToken<{ getTime(): number }>;
}

export const routes: Routes = [
  {
      path: '',
      loadChildren: async (): Promise<Routes> => {
        const { App, TimeServiceToken } =
          await loadRemoteModule<Mfe1Module>('mfe1', './Component');

        return [
          {
            path: '',
            component: App,
            providers: [{ provide: TimeServiceToken, useExisting: TimeService }],
          },
        ];
      },
    },
];
