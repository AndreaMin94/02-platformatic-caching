# My cache app

In questa app vogliamo migliorare le prestazioni di un'applicazione web utilizzando una cache.
Cosa faremo:

- invalideremo la cache quando i dati cambiano
- controlleremo cosa viene memorizzato nella cache e per quanto
- invalideremo la cache per rotte e tag specifici
- cache built-in senza l'utilizzo di plugin esterni

Utilizzare questa soluzione quando:

- l'API fornisce dati che non cambia frequentemente
- si vuole ridurre il carico sul database e velocizzare le risposte
- si ha bisogno di invalidare la cache quando una specifica risorsa viene aggiornata
- si sta costruendo una applicazione con alto traffico

## Soluzione

Watt fornisce la memorizzazione nella cache HTTP integrata con invalidazione basata su tag che funziona con qualsiasi framework web Node.js.
Il livello di caching opera a livello HTTP, rendendolo indipendente dal framework: è possibile utilizzare le stesse API di caching indipendentemente dalla scelta del framework web sottostante.

Questa guida mostra come:

- configurare Fastify e abilitare HTTP caching nella app Watt
- risposte dei tag per l'invalidazione intelligente della cache
- invalidare la cache per rotte e tag specifici
- testare la cache

## 1. Setup Fastify e abilitare HTTP caching

Per prima cosa, creiamo l'app tramite il comando

``` bash
    npm create wattpm
```

scegliamo il progetto @platformatic/node per creare un servizio Fastify-based che conterrà gli endpoint cachati.

Questa è l'app:

02-platformatic-http-caching/
├── watt.json                 # Watt configuration
├── package.json
└── web/
    └── api/                  # Your service
        ├── package.json
        ├── watt.json # Service configuration
        └── index.js          # Main service file

Installiamo **@fastify/autoload** e creiamo la cartella routes

``` bash
    cd web/api
    npm install fastify @fastify/autoload
    mkdir -p routes
    cd ..
```

Ora creiamo l'app Fastify e facciamo l'autoload delle rotte. Modifichiamo il file `web/api/index.js`:

``` js
import fastify from 'fastify'
import autoload from '@fastify/autoload'
import { join } from 'path'

export async function create () {
  const app = fastify({
    loggerInstance : globalThis.platgormatic?.logger
  })

  app.register(autoload, {
    dir: join(import.meta.dirname, 'routes')
  });

  app.get('/', () => 'Hello World!')

  return app;
}
```

<!-- ## 2. aggiungiamo service multipli

Creiamo due app **@platformatic/composer** per creare un API gateway e  poi un **@platformatic/node** service per il backend. -->