import { expect, test } from 'vitest'
import { en } from '../../src/text/en'
import { fil } from '../../src/text/fil'

/** Every place that holds words, such as "fields.salary.label". */
const places = (value: unknown, at = ''): string[] =>
  typeof value === 'object' && value !== null
    ? Object.entries(value).flatMap(([key, inner]) => places(inner, `${at}.${key}`))
    : [`${at}:${typeof value}`]

test('Filipino has the same words as English, with none missing', () => {
  expect(places(fil)).toEqual(places(en))
})
test('no text is empty', () => {
  expect(JSON.stringify([en, fil])).not.toContain('""')
})
