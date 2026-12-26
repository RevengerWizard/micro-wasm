import { copyFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const output = resolve(root, 'public')

await mkdir(output, { recursive: true })
await build({
  entryPoints: [resolve(root, 'index.js')],
  outfile: resolve(output, 'index.js'),
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2022'],
})

for (const file of ['index.html', 'micro.wasm', 'pak0']) {
  await copyFile(resolve(root, file), resolve(output, file))
}
