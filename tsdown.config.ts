/**
 * tsdown config for the dsh-skin-lab package: the Node-half lib build plus
 * the browser client bundle. The client bundle emits the official closure
 * factory artifact — `window.__ModuleLoader__.load({ id, factory })` — and
 * resolves the platform modules through the injected `require` (the loader
 * module table; cordis DI entities, no globals). The platform list mirrors
 * the shell seed table in `packages/client/web/src/platform.ts` of the DSH
 * checkout.
 */
import { defineConfig } from 'tsdown'

const PLATFORM_MODULES = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-web-react',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-ui-attachment',
  '@deepseek-ai/dsh-client-schema-form',
] as const

const ID = 'dsh-skin-lab'

export default defineConfig([
  // Node half (host loader entry): lib/index.js.
  {
    name: ID,
    entry: ['src/index.ts'],
    outDir: 'lib',
    format: ['esm'],
    platform: 'node',
    target: 'es2024',
    dts: false,
    clean: false,
    // Keep lib/index.js (package.json "type": "module" already marks it ESM).
    fixedExtension: false,
    // cordis + settings + schemastery resolve at runtime from the dsh profile
    // tree (settings) or the package's own install (schemastery), never
    // bundled here.
    external: ['@deepseek-ai/cordis', '@deepseek-ai/dsh-settings', 'schemastery'],
  },
  // Browser client bundle: lib/client.js, a __ModuleLoader__ closure factory.
  {
    name: `${ID}/client`,
    entry: { client: 'src/client/index.ts' },
    outDir: 'lib',
    format: 'cjs',
    platform: 'browser',
    target: 'es2022',
    dts: false,
    sourcemap: true,
    clean: false,
    external: [...PLATFORM_MODULES],
    // Anything not in the platform module table must inline (React stays
    // external; every private dependency bundles).
    noExternal: (id: string) => (PLATFORM_MODULES.includes(id as never) ? undefined : true),
    define: {
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production'),
    },
    outputOptions: {
      entryFileNames: 'client.js',
      banner: `window.__ModuleLoader__.load({ id: ${JSON.stringify(ID)}, factory: (require) => {`,
      footer: 'return module.exports; } });',
      intro: 'var module = { exports: {} }; var exports = module.exports;',
    },
  },
])
