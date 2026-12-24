#!/usr/bin/env node
// Makes web-ready copies of a chat's images so you can pick some for the site.
//
//   node scripts/prep-images.mjs ~/imessage_export/attachments/10 ~/imessage_export/web_ready
//
// Converts HEIC/TIFF/PNG to JPEG, shrinks to 1080px and strips metadata
// (iPhone photos contain GPS coordinates, and the site is public).
// Uses macOS's built-in `sips` to read HEIC. Originals are not modified.

import { execFile } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { extname, join, parse } from 'node:path'
import { promisify } from 'node:util'
import sharp from 'sharp'

const run = promisify(execFile)
const [from, to] = process.argv.slice(2)
if (!from || !to) {
  console.error('Usage: node scripts/prep-images.mjs <attachments folder> <output folder>')
  process.exit(1)
}

mkdirSync(to, { recursive: true })
const tmp = mkdtempSync(join(tmpdir(), 'prep-images-'))
const files = readdirSync(from).filter((f) => /\.(heic|tiff?|png|jpe?g|gif)$/i.test(f))
const failed = []
let done = 0

async function convert(file) {
  const ext = extname(file).toLowerCase()
  const name = parse(file).name
  let input = join(from, file)
  try {
    if (ext === '.gif') {
      await sharp(input, { animated: true }).toFile(join(to, `${name}.gif`))
    } else {
      if (ext === '.heic') {
        const jpg = join(tmp, `${file}.jpg`)
        await run('sips', ['-s', 'format', 'jpeg', input, '--out', jpg])
        input = jpg
      }
      // sharp drops all metadata unless told to keep it; rotate() applies the
      // EXIF orientation first so photos don't end up sideways
      await sharp(input)
        .rotate()
        .resize({ width: 1080, height: 1080, fit: 'inside', withoutEnlargement: true })
        .flatten({ background: '#fff' })
        .jpeg({ quality: 80 })
        .toFile(join(to, `${name}.jpg`))
    }
    done++
  } catch (e) {
    failed.push(`${file}: ${e.message.split('\n')[0]}`)
  }
}

const queue = [...files]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await convert(queue.shift())
  }),
)
rmSync(tmp, { recursive: true })
console.log(`${done} of ${files.length} images ready in ${to}`)
if (failed.length) console.log(`Skipped:\n  ${failed.join('\n  ')}`)
