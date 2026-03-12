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