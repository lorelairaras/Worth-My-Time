// Draws the picture that goes with a shared link: npm run preview-picture
import { chromium } from '@playwright/test'
import { createServer } from 'vite'

const server = await createServer({ server: { port: 4196, strictPort: true, host: '127.0.0.1' } })
await server.listen()
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.goto('http://127.0.0.1:4196/brand/preview.html')
  await page.locator('.scene').waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: 'public/preview.png' })
} finally {
  await browser.close()
  await server.close()
}
