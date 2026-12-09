import { loadRemoteModule } from '@angular-architects/native-federation';
import { Route, Routes } from '@angular/router';
import { TimeService } from './services/time.service';
import { InjectionToken } from '@angular/core';


export const routes: Routes = [
  {
      path: '',
      loadChildren: async (): Promise<Routes> => {
        const { routes: childRoutes,  } =
          await loadRemoteModule<{
            routes: Route[];
          }>('mfe1', './Routes');

        const {TimeServiceToken} = 
          await loadRemoteModule<{
            TimeServiceToken: InjectionToken<{ getTime(): number }>;
          }>('mfe1', './TimeServiceToken');

        return [
          {
            path: '',
            data: { title: 'Shell Children' },
            children: childRoutes,
            providers: [{ provide: TimeServiceToken, useExisting: TimeService }],
          },
        ];
      },
    },
];
