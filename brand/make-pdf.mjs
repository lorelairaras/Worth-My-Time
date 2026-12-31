// Prints the character sheet to docs/. Give the version: npm run brand -- 1.0.0
import { chromium } from '@playwright/test'
import { createServer } from 'vite'

const version = process.argv[2]
if (!/^\d+\.\d+\.\d+$/.test(version ?? '')) throw new Error('Give a version, such as 1.0.0')
const server = await createServer({ server: { port: 4195, strictPort: true, host: '127.0.0.1' } })
await server.listen()
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.goto('http://127.0.0.1:4195/brand/')
  await page.locator('.page').last().waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({
    path: `docs/brand-sheet_v${version}.pdf`,
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  })
} finally {
  await browser.close()
  await server.close()
}
