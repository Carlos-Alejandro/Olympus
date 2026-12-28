import { renderToString } from 'react-dom/server'
import { App } from './app/App.tsx'

/** HTML de la landing para el build. Lo usa `scripts/prerender.mjs`. */
export function render() {
  return renderToString(<App />)
}
