import { build } from 'esbuild'
import { copyFile, mkdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outdir = resolve(root, 'dist')
await rm(outdir, { recursive: true, force: true })
await mkdir(outdir, { recursive: true })

// Host bundle: vendor magpie + our host code. DSH-provided packages stay external.
await build({
  absWorkingDir: root,
  entryPoints: ['src/index.js'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  outfile: 'dist/index.js',
  external: ['@deepseek-ai/*'],
  legalComments: 'none',
  logLevel: 'info',
})

// Client bundle: CJS factory wrapped in DSH's module loader envelope.
await build({
  absWorkingDir: root,
  entryPoints: ['src/client.jsx'],
  bundle: true,
  platform: 'browser',
  format: 'cjs',
  target: 'es2022',
  loader: { '.css': 'text', '.svg': 'dataurl' },
  external: ['react'],
  outfile: 'dist/client.js',
  legalComments: 'none',
  logLevel: 'info',
  banner: {
    js: 'window.__ModuleLoader__.load({id:"dsh-doubao-work",factory:(require)=>{var module={exports:{}};var exports=module.exports;',
  },
  footer: {
    js: 'return module.exports;}});',
  },
})

await copyFile(resolve(root, 'src/mcp-bridge-child.mjs'), resolve(outdir, 'mcp-bridge-child.mjs'))
console.log('Built dist/index.js, dist/client.js and dist/mcp-bridge-child.mjs')
