/**
 * Escribe el contenido y las etiquetas de la landing en `dist/index.html`, para quien no ejecuta JavaScript:
 * algunos buscadores, lectores y vistas previas. Se ejecuta al final de `npm run build`.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'

const SERVER_BUILD = new URL('../dist-ssr/', import.meta.url)
const PAGE = new URL('../dist/index.html', import.meta.url)
const ROOT = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', SERVER_BUILD).href)
const template = await readFile(PAGE, 'utf8')
if (!template.includes(ROOT)) throw new Error(`No se encontró ${ROOT} en dist/index.html`)

const { body, head } = render()
const page = template
  .replace('</head>', () => `  ${head}\n  </head>`)
  .replace(ROOT, () => `<div id="root">${body}</div>`)

await writeFile(PAGE, page)
await rm(SERVER_BUILD, { recursive: true })

if (!head.includes('og:image')) console.warn('Falta el dominio (`url` en src/data/site.ts): los enlaces compartidos saldrán sin imagen.')
