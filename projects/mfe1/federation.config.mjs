import {
  withNativeFederation,
  fromPackageJson,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'mfe1',

  exposes: {
    // Exporta el componente
    './Component': './projects/mfe1/src/app/components/mfe1-home-page/mfe1-home-page.ts',
    // Exporta la rutas
    './Routes': './projects/mfe1/src/app/app.routes.ts',
    // Exporta el servicio y su token de inyección
    './TimeServiceToken': './projects/mfe1/src/app/services/time.service.ts',
  },

  //shareScope: autoShareScope({level: 'minor'}),

  shared: fromPackageJson()
  .patch(['@angular/*'], { includeSecondaries: { keepAll: true } })
  .override({
    'shared-lib': {
      singleton: true,
      strictVersion: true,
      requiredVersion: '0.0.1',
    }
  }),

  //sharedMappings: mappingsFromWorkspace({ singleton: true }).filter(['@my-org/*']).get(),

  skip: ['rxjs/ajax', 'rxjs/fetch', 'rxjs/testing', 'rxjs/webSocket'],

  // Please read our docs about configuring native federation:
  // https://native-federation.com/docs/v4/angular-adapter/configuration/

  features: {
    denseChunking: true,
    denseExternals: true,
    strictImports: false,
  },
});
