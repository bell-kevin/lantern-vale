import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('./', import.meta.url)
const dist = new URL('dist/', root)
await rm(dist, { recursive: true, force: true })
await mkdir(dist)
for (const name of ['styles.css', 'icon.svg', 'LICENSE']) {
  await cp(new URL(name, root), new URL(name, dist))
}
// Emit .js modules for static hosts without a .mjs MIME mapping.
for (const name of ['index.html', 'app.mjs', 'game.mjs', 'scene.mjs']) {
  const source = await readFile(new URL(name, root), 'utf8')
  await writeFile(new URL(name.replace('.mjs', '.js'), dist), source.replaceAll('.mjs', '.js'))
}
await writeFile(new URL('.nojekyll', dist), '')
