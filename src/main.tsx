import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App.tsx'
import './styles/globals.css'

const FONT_TIMEOUT_MS = 3000

/** Espera a la tipografía: con la del sistema, el titular ocupa más líneas y la portada salta al cambiarla. */
async function waitForFont() {
  const timeout = new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT_MS))
  await Promise.race([document.fonts.load('900 1em Archivo'), timeout]).catch(() => undefined)
}

await waitForFont()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
