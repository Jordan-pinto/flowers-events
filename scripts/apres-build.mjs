// Après `next build`, deux retouches du dossier out/ :
// 1. Next exporte les segments préchargés dans « __next.contact/__PAGE__.txt », mais le navigateur demande
//    « __next.contact.__PAGE__.txt » : on copie chaque fichier sous le nom attendu (sinon 404 et rechargement complet).
// 2. Calcule l'empreinte (sha256) des scripts en ligne de chaque page et écrit worker/csp.json
//    ({ "/chemin": "politique CSP" }), que le Worker applique : aucun autre script en ligne n'est autorisé.
import { readdir, readFile, writeFile, copyFile, stat } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = fileURLToPath(new URL('../out/', import.meta.url))
let copies = 0
for (const f of await readdir(OUT, { recursive: true })) {
  const morceaux = f.split(sep)
  const i = morceaux.findIndex(m => m.startsWith('__next.'))
  if (i < 0 || i === morceaux.length - 1 || morceaux[0] === '_next' || !(await stat(join(OUT, f))).isFile()) continue
  const aplati = [...morceaux.slice(0, i), morceaux.slice(i).join('.')].join(sep)
  await copyFile(join(OUT, f), join(OUT, aplati))
  copies++
}
console.log(`Segments préchargés : ${copies} copies`)

const fichiers = (await readdir(OUT, { recursive: true })).filter(f => f.endsWith('.html'))

const base = [
  "default-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'", // styles en ligne de framer-motion et de next/font
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
]

const carte = {}
for (const f of fichiers) {
  const html = await readFile(join(OUT, f), 'utf8')
  const empreintes = new Set()
  for (const [, attributs, code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attributs) || /type="application\/ld\+json"/.test(attributs) || !code) continue
    empreintes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`)
  }
  let chemin = '/' + relative(OUT, join(OUT, f)).split(sep).join('/').replace(/\.html$/, '')
  chemin = chemin === '/index' ? '/' : chemin.replace(/\/index$/, '')
  carte[chemin] = [`script-src 'self' ${[...empreintes].join(' ')}`.trim(), ...base].join('; ')
}

await writeFile(new URL('../worker/csp.json', import.meta.url), JSON.stringify(carte, null, 2) + '\n')
console.log(`CSP : ${Object.keys(carte).length} pages (${Object.keys(carte).join(', ')})`)
