import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'

const css = readFileSync('src/ui/styles/tokens.css', 'utf8')
const read = (block: string) =>
  Object.fromEntries(
    [...block.matchAll(/--([\w-]+): (#[\da-f]{6});/g)].map(([, name = '', hex = '']) => [name, hex])
  )
const start = css.indexOf("[data-theme='dark']")
const light = read(css.slice(0, start))
const dark = { ...light, ...read(css.slice(start, css.indexOf(':not([data-theme])'))) }

const weights = [0.2126, 0.7152, 0.0722]
/** WCAG 2.2 relative luminance and contrast. */
const luminance = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * (weights[i] ?? 0), 0)
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

const surfaces = ['paper', 'wash', 'job-a-tint', 'job-b-tint']
const text: [string, string[]][] = [
  ['ink', surfaces],
  ['soft', surfaces],
  ['wrong', surfaces],
  ['action', ['paper', 'wash']],
  ['action-strong', ['paper', 'wash']],
  ['job-a', ['paper', 'wash']],
  ['job-b', ['paper', 'wash']],
  ['on-action', ['action', 'action-strong']],
  ['on-night', ['night']],
  ['on-bar', ['bar']],
  ['night-soft', ['night']],
  ['night-a', ['night']],
  ['night-b', ['night']],
]
const parts: [string, string[]][] = [
  ['edge', surfaces],
  ['action', surfaces],
  ['travel', ['night']],
]

describe.each([
  ['light', light],
  ['dark', dark],
])('%s theme', (_, colours) => {
  const pairs = (list: [string, string[]][]) =>
    list.flatMap(([front, backs]) => backs.map((back) => [front, back] as const))
  test.each(pairs(text))('text %s on %s reaches 7:1', (front, back) => {
    expect(contrast(colours[front] ?? '', colours[back] ?? '')).toBeGreaterThanOrEqual(7)
  })
  test.each(pairs(parts))('part %s on %s reaches 3:1', (front, back) => {
    expect(contrast(colours[front] ?? '', colours[back] ?? '')).toBeGreaterThanOrEqual(3)
  })
})
