/**
 * Converte as fotos originais de image-sources/ em WebP otimizado em public/images/.
 * Uso: npm run images
 * Para adicionar uma foto: coloque o original em image-sources/ e rode o comando.
 */
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'image-sources'
const OUT = 'public/images'
const QUALITY = 70

/** Versões extras (largura em px) para imagens que usam srcset. */
const extraWidths = { 'equipe-ct': [640] }
/** Largura máxima por imagem (o resto mantém o tamanho original). */
const maxWidth = { logo: 96 }

await mkdir(OUT, { recursive: true })
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
let before = 0
let after = 0

for (const file of files) {
  const name = path.parse(file).name
  const input = path.join(SRC, file)
  const meta = await sharp(input).metadata()
  const jobs = [{ suffix: '', width: Math.min(meta.width ?? 9999, maxWidth[name] ?? 9999) }]
  for (const w of extraWidths[name] ?? []) jobs.push({ suffix: `-${w}`, width: w })

  for (const { suffix, width } of jobs) {
    const out = path.join(OUT, `${name}${suffix}.webp`)
    const info = await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 6 }).toFile(out)
    after += info.size
  }
  before += (await sharp(input).toBuffer()).length
}

console.log(`${files.length} imagens · ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB (todas as versões)`)
