# Native Federation

Native Federation es una tecnología de Angular que permite a los desarrolladores compartir y consumir módulos de Angular entre diferentes aplicaciones de manera eficiente. Esta funcionalidad es especialmente útil en entornos de micro frontends, donde múltiples equipos trabajan en distintas partes de una aplicación grande.

## Referencias

### Micro-Frontends en Angular

- [Micro-Frontends & Angular with Manfred Steyer](https://www.youtube.com/watch?v=2KePdr9igLg) video en YouTube de `My 50 Cents`. Entrevista a Manfred Steyer, creador de Native Federation. 

### Native Federation

- [Micro Frontends en Angular: Cómo usar Native Federation](https://www.youtube.com/watch?v=P27WpTfp0QA) video en YouTube de `Combinatoria`

- [¿Cómo comunicar Micro-Frontends con Angular y Native Federation? (¡La forma más simple!)](https://www.youtube.com/watch?v=wNdEBO5wvko) video en YouTube de `Combinatoria`. Comunicación mediante librerías compartidas

- [Angular Micro Frontend Tutorial 🔥 | Step-by-Step Guide with Module Federation](https://www.youtube.com/watch?v=ZlJ__9bYHxs) video en YouTube de `Web Tech Talk`. Ejemplo de un proyecto de películas y tickets disponibles, usando Native Federation (pese al confuso titulo). El shell muestra los dos módulos juntos y se comunican mediante eventos nativos de windows. Los módulos exponen componentes y el shell los carga como componentes dinámicos, incluyendo un servicio para cargar desde el modulo.

- [How to Setup Micro Frontends in Angular 22 | Step by Step from Scratch](https://www.youtube.com/watch?v=SbpcbShc8uE&t=147s) video en YouTube de `LEARNING PARTNER`. Ejemplo de un proyecto de banca con dos micro frontends y un shell. Se comparten las rutas

- [Angular Microfrontends with Native Federation (Part 1) | Setup Host & Remote Apps + Config Guide](https://www.youtube.com/watch?v=QBmtnIiUJdc) and [Microfrontends with Native Federation (Part 2) | Consume Remote Component with loadRemoteModule](https://www.youtube.com/watch?v=e31ltIi4qEw), 2 videos en YouTube de `Vishal Bajpai`. 

- [Micro‑frontends in Angular with Native Federation (2025): A Practical, End‑to‑End Guide](https://medium.com/@ramalakshmanan1497/micro-frontends-in-angular-with-native-federation-2025-a-practical-end-to-end-guide-22c6815325f4) articulo en Mediun de `Ramalakshmanan`, Ejemplo con 1 shell y dos remotos, para products y checkout exponiendo en cada una el componente y accediendo a ellos en las rutaas del shell.

- [Native Federation - Deep Dive - Part 1/8 - The Mental Model, Why Native Federation Exists and What Changed in v4](https://dev.to/sakthicodes22/the-mental-model-revisited-why-native-federation-exists-and-what-changed-in-v4-1klg) serie de 8 artículos en Dev escritos por `Sakthikumaran Navakumar`.

### Despliegue en Netlify

- [How to Deploy an Angular App in 5 Minutes | Netlify Deployment Guide](https://www.youtube.com/watch?v=BqxSQ-bs8ps) video en YouTube de `CodingForBeginners` con un ejemplo de despliegue mediante drag & drop de la build local.

- [Deploy Angular on Netlify using GitHub - Easy Steps](https://www.youtube.com/watch?v=WTrvJOzs_9w) video en YouTube de `Shoeb Joarder PhD`. Configuración para el despliegue y uso de variables de entorno. Se usa el plugin de despliegue de Netlify. 

## Aplicaciones de ejemplo

Creamos dos aplicaciones independientes de Angular: `shell` y `mf1`. La primera aplicación (`shell`) actuará como un host que consumirá un módulo expuesto por la segunda aplicación (`mf1`).

```shell
cd federation
# Creamos el workspace sin aplicaciones
ng new . --ai-config vscode --create-application false
# Modificamos el mensaje del primer commit
git commit --amend -m "Initial commit"
# Añadimos Angular Linter
ng add angular-eslint
git add .
git commit -m "Add Angular Linter"
# Creamos la primera aplicación
git checkout -b feature/shell
ng g app shell --style css --ssr false -t -s -p alc
git add .
git commit -m "Create shell application"
git checkout main
git worktree add ../shell  feature/shell
# Creamos la segunda aplicación
git checkout -b feature/mfe1 main
ng g app mfe1 --style css --ssr false -t -s -p alc
git add .
git commit -m "Create mf1 application"
git checkout main
git worktree add ../mfe1  feature/mfe1
```

## Instalación de Native Federation

En el proyecto, instalamos el paquete `@angular-architects/native-federation` para habilitar la funcionalidad de federación de módulos.

```shell
git checkout main
npm i @angular-architects/native-federation -D
git add .
git commit -m "Install Angular Native Federation"
```

### Aplicación `mf1` como módulo remoto

El la aplicación `mf1`, inicializamos la configuración de Native Federation para exponer un módulo remoto. Esto se hace ejecutando el siguiente comando:

```shell
cd ../mfe1
git merge main
npm i
ng g @angular-architects/native-federation:init --project mfe1 --port 4201 --type remote
git add .
git commit -m "Initialize Native Federation for mfe1 as remote"
```

Se crea el archivo `federation.config.js` en la raíz de cada proyecto, que contiene la configuración necesaria para la federación de módulos. Inicialmente el componente app de la aplicación `mf1` se expone como './Component'. Si se quiere exponer cualquier otro componente, se expondrá también en la configuración.

### Aplicación `shell` como host dinámico

En la aplicación `shell`, inicializamos la configuración de Native Federation como host dinámico (shell) para consumir módulos remotos. Esto se hace ejecutando el siguiente comando:

```shell
cd ../mfe1
git merge main
npm i
ng g @angular-architects/native-federation:init --project shell --port 4200 --type dynamic-host
git add .
git commit -m "Initialize Native Federation for shell as dynamic host"
```

Además del archivo `federation.config.js`, se crea un archivo `public/federation.manifest.json` donde se añadirán los módulos que se quieren consumir de otras aplicaciones. En este caso, se añadirá el módulo `mf1` que se expone en la aplicación `mf1`.

```json
{
  "mfe1": "http://localhost:4201/remoteEntry.json"
}
```

## Carga de módulos remotos desde la aplicación `shell`

Se utilizan las rutas de Angular para cargar los módulos remotos desde la aplicación `shell`. En el archivo `app.routes.ts`, se define una ruta que carga el componente expuesto por la aplicación `mf1` utilizando la función `loadRemoteModule`.

```typescript
import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      loadRemoteModule('mfe1', './Component').then((m) => m.App),
  }
];
```
```shell
git add .
git commit -m "Load remote module from mfe1 in shell application"
```

Comprobamos el correcto funcionamiento de la federación ejecutando ambas aplicaciones en paralelo:

```shell
cd ../mfe1
ng serve mfe1 --port 4201
cd ../shell
ng serve shell --port 4200
```

## Preparación del despliegue de la federación

En el shell, el fichero `federation.manifest.json` hace referencia al módulo remoto `mf1` con su url local. Para que funcione cuando se despliegue en un servidor, podemos utilizar diferentes environments de Angular.

```shell
ng g environments --project shell
``` 

Se necesita ajustar el fichero Angular.json para el build de la aplicación basado en Native Federation.

El fileReplacements que se declara en `build.configurations.development`, que pertenece al builder de Native Federation se debe mover a `esbuild.configurations.development`, que pertenece a @angular/build:application.

Se crean dos ficheros manifest.json, uno para producción y otro para desarrollo. En el fichero `federation.prod.manifest.json` se debe poner la url del módulo remoto `mf1` en el servidor donde se vaya a desplegar. En el fichero `federation.dev.manifest.json` se debe poner la url del módulo remoto `mf1` en el servidor local.

```json federation.prod.manifest.json
{
  "mfe1": "http://url-del-servidor/remoteEntry.json"
}
```

```json federation.dev.manifest.json
{
  "mfe1": "http://localhost:4201/remoteEntry.json"
}
```

En los ficheros de environment, se debe indicar el fichero manifest.json que se va a utilizar en cada entorno.

```typescript environment.development.ts
export const environment = {
  production: true,
  federation: 'federation.prod.manifest.json',
};
```
```typescript environment.ts
export const environment = {
  production: false,
  federation: 'federation.dev.manifest.json',
};
``` 

Finalmente , en el fichero `main.ts` de la aplicación `shell`, se debe inicializar la federación con el fichero manifest.json correspondiente al entorno.

```typescript main.ts
import { initFederation } from '@angular-architects/native-federation';
import { environment } from './environments/environment';

initFederation(environment.federation, {
  hostRemoteEntry: { url: './remoteEntry.json' },
})
  .catch((err) => console.error(err))
  .then(() =>  import('./bootstrap'))
  .catch((err) => console.error(err));
```

Añadimos al repositorio los cambios realizados para el despliegue de la federación:

```shell
git add .
git commit -m "Prepare shell application for deployment with Native Federation"
```

Una alternativa para desplegar la misma build del shell en preproducción y producción, es publicar el manifest como configuración del despliegue. El shell solicita un archivo con nombre fijo y el pipeline copia o genera ese JSON con las URLs de remoteEntry.json del entorno destino. Native Federation lo lee al arrancar, así que puedes actualizar las URLs sin recompilar Angular.

## Deploy de la federación a Netlify

1. Creamos un repositorio en GitHub y subimos el proyecto.
   Es importante incluir un fichero `netlify.toml` en la raíz del proyecto (carpeta public) para evitar problemas de CORS y facilitar el funcionamiento como SPA.

    ```toml netlify.toml
    [[headers]]
      for = "/*"
      [headers.values]
        Access-Control-Allow-Origin = "*"
    [[redirects]]
      from = "/*"
      to = "/index.html"
      status = 200
    ```

2. Creamos el sitio en Netlify para la aplicación `mfe1`.
      - SIN el plugin de despliegue de Netlify, que no parece funcionar con Native Federation.
      - nombre del proyecto: `fedemfe1`
      - la rama a desplegar `feature/mfe1`, 
      - base directory: (nada)
      - comando de build: `npm run build mfe1` (= ng build --project mfe1) 
      - carpeta de salida: `dist/mfe1/browser`
      - environment variables: `ANGULAR_PROJECT = mfe1` (no necesaria al no usar el plugin de despliegue de Netlify)
   
3. Actualizamos la aplicación `shell`    
   1. Añadimos los datos del sitio de `mfe1` en el fichero `federation.prod.manifest.json` de la aplicación `shell`.
   
  ```json federation.prod.manifest.json
  {
    "mfe1": "https://fedemfe1.netlify.app/remoteEntry.json"
  }
  ```

   2. Añadimos la configuración necesaria como SPA en el fichero `netlify.toml` o en el fichero `_redirects` en la raíz del proyecto (carpeta public).

   ``` _redirects
   /*  /index.html   200
  ```

   3. Comiteamos los cambios en el repositorio y los subimos a GitHub.

```
cd shell
git add .
git commit -m "Update Angular config for Netlify deployment"
git push
```

4. Creamos el sitio para la aplicación `shell`.
    - SIN el plugin de despliegue de Netlify, que no parece funcionar con Native Federation.
    - nombre del proyecto: `fedeshell`
    - la rama a desplegar: `feature/shell`,
    - base directory: (nada)
    - comando de build: `npm run build shell` (= ng build --project shell) 
    - carpeta de salida: `dist/shell/browser`.
    - environment variables: `ANGULAR_PROJECT = shell` (no necesaria al no usar el plugin de despliegue de Netlify)
  
## Comunicación entre los módulos remotos y el host

### Servicio compartido

Se puede crear un servicio compartido entre los módulos remotos y el host para facilitar la comunicación. Por ejemplo, podemos crear un servicio llamado `TimeService` que proporcione un timestamp correspondiente al momento en que se instancia.

```shell
ng g s services/time --type service --add-type-to-class-name true
```

```ts time.service.ts
import { Service } from '@angular/core';

@Service()
export class TimeService {
  readonly #time = new Date().getTime();

  getTime(): number {
    return this.#time;
  }
}
```

En el componente `App` de las dos aplicaciones, se inyecta el servicio `TimeService` y se muestra el timestamp en la vista.

```ts app.component.ts
import { Component } from '@angular/core';
import { TimeService } from './services/time.service';

@Component({
  selector: 'app-root',
  template: `
    <h1>Hello, {{ title() }}</h1>
    <p>Time: {{ timeService.getTime() }}</p>

    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('mfe1');
  protected readonly timeService = inject(TimeService);
}
```

Hasta aquí, cada aplicación tiene su propio servicio `TimeService` y, por lo tanto, su propio timestamp. Para compartir el mismo servicio realizamos los siguientes cambios

**La aplicación `mfe1`**

- define un InjectionToken para el contrato { getTime(): number }
- le da un valor por defecto que es el servicio `TimeService` de la propia aplicación
- exporta el token junto con App desde ./Component
- inyecta ese token en lugar del servicio.

```ts app.component.ts
import { Component, inject, InjectionToken, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TimeService } from './services/time.service';


export const TimeServiceToken = new InjectionToken<{
  getTime(): number;
}>('TimeService', {
  providedIn: 'root',
  factory: () => inject(TimeService),
});

// ...
export class App {
  protected readonly title = signal('mfe1');
  protected readonly timeService = inject(TimeServiceToken);
}
```

Si la aplicación se ejecuta de manera independiente, el token se resuelve con el servicio `TimeService` de la propia aplicación. Si la aplicación se ejecuta como módulo remoto, el token se resuelve con el servicio `TimeService` del host.

**La aplicación  `shell`**

- carga el módulo federado con loadChildren
- devuelve una ruta hija para App 
- en ella define el proveedor { provide: tokenDelMfe, useExisting: TimeService }. useExisting hace que Angular entregue al remoto el mismo objeto que usa el shell

```ts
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
```

De esta manera la instancia del servicio `TimeService` es compartida entre el host y el módulo remoto, y ambos muestran el mismo timestamp.

Lo mismo podría hacerse con un servicio de estado compartido, que mantenga información que pueda ser leída y modificada por ambos módulos.

Subimos a GIt/GitHub los cambios realizados para la comunicación entre los módulos remotos y el host:

```shell
cd ../shell
git add .
git commit -m "Add shared TimeService for communication with mfe1"
git push

cd ../mfe1
git add .
git commit -m "Add token for use of shared TimeService from shell"
git push
```

## Librerías compartidas

Son una alternativa para compartir servicios entre el host y los módulos remotos. Se pueden crear librerías compartidas que contengan servicios, componentes o cualquier otro recurso que se quiera compartir entre las aplicaciones.

Creamos una nueva rama como worktree en la que añadimos una librería compartida llamada `shared-lib`.

```shell
git branch feature/shared-lib main
git worktree add ../shared-lib  feature/shared-lib
cd ../shared-lib
npm i
ng g lib shared-lib -p alc
git add .
git commit -m "Create shared-lib library"
```

### Servicio de estado compartido

Añadimos en la librería un servicio de estado que llamaremOS `SharedStoreService`. Este servicio mantendrá un estado compartido entre el host y los módulos remotos.

```shell
ng g s services/shared-store 
```

```ts types/state.ts
export interface State {
  message: string;
}
```

```ts shared-store.service.ts'
import { Service, signal } from '@angular/core';
import { State } from '../types/state';

@Service()
export class SharedStore {

  readonly #state = signal<State>({
    message: 'Hello from SharedStore!',
  })

  setMessage(message: string): void {
    this.#state.update(state => ({ ...state, message }));
  }

  getMessage(): string {
    return this.#state().message;
  }
}
```

Exponemos el servicio en el archivo `public-api.ts` de la librería.

```ts public-api.ts
/*
 * Public API Surface of shared-lib
 */

export * from './lib/shared-lib';
export * from './lib/services/shared-store';
```

Añadimos a Git/GitHub los cambios realizados para la librería compartida:

```shell
git add .
git commit -m "Add SharedStore service to shared-lib library"
```

### Uso de la librería en el proyecto

Para usar la librería en las aplicaciones necesitamos construir el build de la librería y crear un enlace simbólico. Esto se hace ejecutando el siguiente comando en la raíz del proyecto:

```shell
cd ../shared-lib
npm run build shared-lib
cd dist/shared-lib (terminal como administrador)
npm link
```
Crea un enlace simbólico (symlink) de la build 'C:\Desarrollo\Teaching_Courses\Frontent\Angular\Angular.Studio\shared-lib\dist\shared-lib' en la carpeta global de Node: 'C:\Program Files\nvm\v26.13.1\node_modules\shared-lib'

Necesitamos construir un enlace simbólico a la librería en el directorio node_modules de cada aplicación:

```shell
cd ../../shell
npm link shared-lib
cd ../mfe1
npm link shared-lib
```

Finalmente configuramos los módulos host y remoto para que usen la misma instancia del servicio de estado compartido de la librería. 

```mjs federation.config.mjs
  shared: fromPackageJson()
  .patch(['@angular/*'], { includeSecondaries: { keepAll: true } })
  .override({
    'shared-lib': {
      singleton: true,
      strictVersion: true,
      requiredVersion: '0.0.1',
    }
  }),
```

## Distribución de la librería compartida

Normalmente , las librerías compartidas se distribuyen como paquetes npm. Para ello, se puede empaquetar la librería y subirla a un registro de paquetes privado o público. 

Una alternativa , que usaremos en este caso, vamos a empaquetar la librería y crear un archivo tgz que se pueda instalar en las aplicaciones.

```shell
cd ../shared-lib
npm pack dist/shared-lib --pack-destination ./dist
```

Luego podríamos subirlo a un repositorio de artefactos (por ejemplo Nexus, Artifactory, etc.) y que las aplicaciones puedan instalarlo desde allí.

Aun mas simple sera copiar el archivo tgz con la librería empaquetada en una carpeta `vendor` dentro de cada aplicación. 

```shell
cd ../shell
mkdir vendor
cp ../shared-lib/dist/shared-lib/shared-lib-0.0.1.tgz vendor/
cd ../mfe1
mkdir vendor
cp ../shared-lib/dist/shared-lib/shared-lib-0.0.1.tgz vendor/
```

Luego, se puede instalar la librería desde ese archivo tgz, modificando el comando de nmp que usaremos en el despliegue.

```json package.json (rama feature/shell)
"scripts": {
  "install:lib": "npm install ./vendor/shared-lib-0.0.1.tgz",
  "build:deploy:shell": "npm run install:lib && npm run build shell",
}
```

```json package.json (rama feature/mdf1)
"scripts": {
  "install:lib": "npm install ./vendor/shared-lib-0.0.1.tgz",
  "build:deploy:mfe1": "npm run install:lib && npm run build mfe1",
}
```

Finalmente subimos los cambios a git/github:

```shell
cd ../shell
git add .
git commit -m "Add tgz shared lib for deployment"
git push
cd ../mfe1
git add .
git commit -m "Add tgz shared lib for deployment"
git push
```

En las configuraciones de despliegue de Netlify, se debe usar el comando `npm run build:deploy:<app>` en lugar de `npm run build <app>` para que se instale la librería compartida antes de construir la aplicación.

## Mejoras de las aplicaciones

### Componentes dinámicos

Como preparación a su uso en la carga de módulos, exploramos el funcionamiento de la carga de componentes dinámicos en Angular. Creamos un componente `LoadInfo` que recibe un componente como entrada y lo renderiza dinámicamente.

```shell
ng g c components/load-info
```

```ts load-info.component.ts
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
```

- En el template añadimos un `ng-template` con una referencia local `tpl` que será el contenedor donde se renderizará el componente dinámico. 
- En el componente, usamos `viewChild` para obtener una signal de una referencia al template indicándole que debe ser de tipo `ViewContainerRef`, que nos permite manipular el contenido del template.
- En el método `loadInfoComponent`, usamos `ViewContainerRef` para crear una instancia del componente `ShellInfo` y añadirlo al contenedor. 
- En el método `removeInfoComponent`, limpiamos el contenedor para eliminar el componente dinámico.

```
cd ../shell
git add .
git commit -m "Add LoadInfo component for dynamic component loading"
```

### Modificaciones en el proyecto `mfe1`

- Creamos un nuevo componente que hará de página-home de la aplicación `mfe1`. 

```shell
cd ../mfe1
ng g c components/mfe1-home-page
```

Llevamos al componente `Mfe1HomePage` lo que antes teníamos en el componente `App`.

```ts mfe1-home-page.component.ts
@Component({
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
```

Llevamos al servicio `TimeService` el token de inyección `TimeServiceToken` 

```ts time.service.ts
import { inject, InjectionToken, Service } from '@angular/core';

export const TimeServiceToken = new InjectionToken<{
  getTime(): number;
}>('TimeService', {
  providedIn: 'root',
  factory: () => inject(TimeService),
});
```

Llevamos al fichero `app.routes.ts` la ruta que carga el componente `Mfe1HomePage`

```ts app.routes.ts
export const routes: Routes = [
  {
    path: '',
    component: Mfe1HomePage,
   
  }
];
```

El componente App se limita a renderizar el router-outlet

```ts app.component.ts
@Component({
  selector: 'alc-root',
  styles: [],
  template: `
    <router-outlet />
  `,
})
```

Ajustamos a los cambios los elemento expuestos en la configuración de Native Federation, para exponer el componente `Mfe1HomePage` y el token `TimeServiceToken`.

```mjs federation.config.mjs
  exposes: {
    './Component': './projects/mfe1/src/app/components/mfe1-home-page/mfe1-home-page.ts',
    './Routes': './projects/mfe1/src/app/app.routes.ts',
    './TimeServiceToken': './projects/mfe1/src/app/services/time.service.ts',
  },
```

Llevamos los cambios a Git/GitHub:

```shell
cd ../mfe1
git add .
git commit -m "Refactor mfe1 to use Mfe1HomePage component"
```

### Modificaciones en el proyecto `shell`

- Refactorizamos las importaciones de las rutas de acuerdo con la separación que hemos hecho entre rutas y token de inyección en el proyecto `mfe1`.

```ts app.routes.ts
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
```

Añadimos un nuevo componente `LoadModule` que permite cargar dinámicamente el componente expuesto por la aplicación `mfe1`.

```shell 
cd ../shell
ng g c load-module
```

```ts load-module.component.ts
@Component({
  imports: [],
  selector: 'alc-load-module',
  styles: ``,
  template: `
    <ng-template #tpl></ng-template>
  `,
})
export class LoadModule {
  private readonly vcRef = viewChild('tpl', { read: ViewContainerRef });

  // constructor() {
  //   this.loadModule();
  // }

  // async loadModule() {
  //   const { Mfe1HomePage } = await loadRemoteModule('mfe1', './Component');
  //   this.vcRef()?.createComponent(Mfe1HomePage);
  // }

  private readonly loadModule = effect(async () => {
    const { Mfe1HomePage } = await loadRemoteModule('mfe1', './Component');
    this.vcRef()?.createComponent(Mfe1HomePage);
  });
}
```

Refactorizamos App para que use el componente `LoadModule` además de cargar directamente el componente expuesto por la aplicación `mfe1`.

```ts app.component.ts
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
```

Llevamos los cambios a Git/GitHub:

```shell
cd ../shell
git add .
git commit -m "Refactor shell to use also LoadModule component for dynamic loading of mfe1"
