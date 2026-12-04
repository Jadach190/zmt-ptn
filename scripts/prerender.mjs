/**
 * Pré-renderiza a página: injeta o HTML gerado pelo React em dist/index.html.
 * Roda automaticamente no `npm run build`.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const file = 'dist/index.html'
const html = await readFile(file, 'utf8')
if (!html.includes('<!--app-html-->')) throw new Error('Marcador <!--app-html--> não encontrado em dist/index.html')
await writeFile(file, html.replace('<!--app-html-->', render()))
await rm('dist-ssr', { recursive: true, force: true })
console.log('Página pré-renderizada em dist/index.html')
