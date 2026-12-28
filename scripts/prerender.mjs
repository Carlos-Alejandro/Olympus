/**
 * Escribe el contenido de la landing en `dist/index.html`, para quien no ejecuta JavaScript:
 * algunos buscadores, lectores y vistas previas. Se ejecuta al final de `npm run build`.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'

const SERVER_BUILD = new URL('../dist-ssr/', import.meta.url)
const PAGE = new URL('../dist/index.html', import.meta.url)
const ROOT = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', SERVER_BUILD).href)
const template = await readFile(PAGE, 'utf8')
if (!template.includes(ROOT)) throw new Error(`No se encontró ${ROOT} en dist/index.html`)

await writeFile(PAGE, template.replace(ROOT, () => `<div id="root">${render()}</div>`))
await rm(SERVER_BUILD, { recursive: true })
