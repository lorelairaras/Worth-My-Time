import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { address, description, firstPage, picture } from '../../first-page'
import { en } from '../../src/text/en'

test('search results have room for the whole title and description', () => {
  expect(en.title.length).toBeLessThanOrEqual(60)
  expect(description.length).toBeLessThanOrEqual(160)
})

test('the preview picture has the size its tags give', () => {
  const file = readFileSync(`public/${picture.file}`)
  expect([file.readUInt32BE(16), file.readUInt32BE(20)]).toEqual([picture.width, picture.height])
  // Some apps skip large pictures.
  expect(file.length).toBeLessThan(300_000)
})

test('the address is the one the README gives', () => {
  expect(readFileSync('README.md', 'utf8')).toContain(address)
})

test('the first page cannot break the page around it', () => {
  expect(firstPage).not.toMatch(/&(?!amp;|lt;|quot;)/)
  expect(firstPage).not.toMatch(/<script|style=/)
})

test('a dark device gets the dark theme before the app starts', () => {
  const css = readFileSync('src/ui/styles/tokens.css', 'utf8')
  const [dark = '', before = ''] = css.slice(css.indexOf("[data-theme='dark']")).split('@media')
  const colors = before.match(/--[\w-]+: #[\da-f]{6};/g) ?? []
  expect(colors.map((color) => color.split(':')[0])).toEqual([
    '--paper',
    '--ink',
    '--soft',
    '--bar',
    '--on-bar',
  ])
  for (const color of colors) expect(dark).toContain(color)
})
