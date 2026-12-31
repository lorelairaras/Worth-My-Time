import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import type { Plugin } from 'vite'
import { readFileSync } from 'node:fs'

// The built page may load only its own files, and scripts may not open connections
// or submit forms. It is a second barrier: no code here sends anything.
const policy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'none'",
  "form-action 'none'",
  "base-uri 'none'",
].join('; ')

const securityPolicy = (): Plugin => ({
  name: 'security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
      injectTo: 'head-prepend',
    },
  ],
})

// The built files contain these packages, and their licenses ask to travel with them.
const shipped = [
  'react',
  'react-dom',
  'scheduler',
  '@fontsource-variable/archivo',
  '@fontsource-variable/baloo-2',
]

const licenseNotices = (): Plugin => ({
  name: 'license-notices',
  apply: 'build',
  generateBundle() {
    const source = shipped
      .map((name) => `${name}\n\n${readFileSync(`node_modules/${name}/LICENSE`, 'utf8').trim()}\n`)
      .join(`\n${'-'.repeat(72)}\n\n`)
    this.emitFile({ type: 'asset', fileName: 'third-party-licenses.txt', source })
  },
})

export default defineConfig({
  base: './',
  plugins: [react(), securityPolicy(), licenseNotices()],
  build: { assetsInlineLimit: 0, modulePreload: { polyfill: false } },
  test: { include: ['tests/unit/**/*.test.ts'] },
})
