import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { expect, test } from 'vitest'

const documents = readdirSync('docs').filter((name) => name.endsWith('.md'))
const guides = ['README.md', 'CONTRIBUTING.md', 'CHANGELOG.md', 'HANDOVER.md', 'SECURITY.md']
const pages = [...guides, ...documents.map((name) => `docs/${name}`)]
const linkToFile = /\]\(([^)#:]+)(?:#[^)]*)?\)/g

test.each(pages)('links to files in this project open: %s', (page) => {
  const links = [...readFileSync(page, 'utf8').matchAll(linkToFile)].map((link) => link[1] ?? '')
  expect(links.filter((to) => !existsSync(join(dirname(page), to)))).toEqual([])
})

test('the README contents list matches its headings', () => {
  const readme = readFileSync('README.md', 'utf8')
  // GitHub makes a heading's address from its words, in lower case and joined by dashes.
  const headings = [...readme.matchAll(/^## (\d.*)$/gm)].map((heading) =>
    (heading[1] ?? '')
      .toLowerCase()
      .replace(/[^\w -]/g, '')
      .replaceAll(' ', '-')
  )
  const contents = [...readme.matchAll(/\]\(#([^)]+)\)/g)].map((link) => link[1])
  expect(headings.length).toBeGreaterThan(0)
  expect(contents).toEqual(headings)
})
