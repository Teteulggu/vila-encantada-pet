import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { render } = await import('../dist-ssr/entry-server.js')
const html = render()

const arquivo = resolve(raiz, 'dist/index.html')
const tpl = readFileSync(arquivo, 'utf8')
const marcador = '<div id="root"></div>'
if (!tpl.includes(marcador)) throw new Error('marcador #root não encontrado no dist/index.html')

writeFileSync(arquivo, tpl.replace(marcador, `<div id="root">${html}</div>`))
console.log(`prerender ok: ${arquivo}`)
