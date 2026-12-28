import { renderToString } from 'react-dom/server'
import { App } from './app/App.tsx'
import { headTags } from './lib/head.ts'

/** Contenido y etiquetas de la landing para el build. Los usa `scripts/prerender.mjs`. */
export function render() {
  return { body: renderToString(<App />), head: headTags() }
}
