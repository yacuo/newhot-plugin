/**
 * Browser client bundle for the NewHot DSH plugin.
 *
 * Output is a closure factory: `window.__ModuleLoader__.load({ id, factory })`.
 * react / react/jsx-runtime are resolved from the host module table.
 *
 * API base is injected at build time:
 *   NEWHOT_API_BASE=http://127.0.0.1:8788 npm run build   # local API
 *   unset                                               # https://api.newhot.org
 */
import { createRequire } from 'node:module'
import { defineConfig } from 'tsdown'

const pkg = createRequire(import.meta.url)('./package.json') as { version: string }
const id = 'dsh-plugin-newhot'

const CLIENT_EXTERNALS = ['react', 'react/jsx-runtime']
const API_BASE = process.env.NEWHOT_API_BASE || 'https://api.newhot.org'

export default defineConfig({
  entry: { client: 'src/app/index.tsx' },
  outDir: 'client',
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  dts: false,
  sourcemap: true,
  clean: false,
  deps: {
    neverBundle: [...CLIENT_EXTERNALS],
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    __PLUGIN_VERSION__: JSON.stringify(pkg.version),
    __NEWHOT_API_BASE__: JSON.stringify(API_BASE),
  },
  outputOptions: {
    entryFileNames: 'client.js',
    banner: `window.__ModuleLoader__.load({ id: ${JSON.stringify(id)}, factory: (require) => {`,
    footer: 'return module.exports; } });',
    intro: 'var module = { exports: {} }; var exports = module.exports;',
  },
})
