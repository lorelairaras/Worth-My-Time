import { fieldNames, kinds, longestNumber, modes, ownLimit, ownTypes, sides } from './fields'
import type { Form, OfferForm, OwnItem } from './validate'

/** The entries as text, for a file the user keeps. The app itself keeps no copy. */
export const toFile = (form: Form) => JSON.stringify({ app: 'worth-my-time', form }, null, 2)

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

/** Commas do not count, because leaving a box once added them past its limit. */
const tooLong = (number: string) => number.replaceAll(',', '').length > longestNumber

function readJob(value: unknown, blank: OfferForm): OfferForm | null {
  if (!isObject(value)) return null
  const kind = kinds.find((k) => k === value.kind)
  const mode = modes.find((m) => m === value.mode)
  if (!kind || !mode) return null
  const job: OfferForm = { ...blank, kind, mode }
  for (const name of fieldNames) {
    const text = value[name]
    // A file from an older version may lack newer fields. They keep their starting value.
    if (text === undefined) continue
    if (typeof text !== 'string' || tooLong(text)) return null
    job[name] = text
  }
  return job
}

function readOwn(value: unknown): OwnItem[] | null {
  if (value === undefined) return []
  if (!Array.isArray(value) || value.length > ownLimit.items) return null
  const items: OwnItem[] = []
  for (const item of value as unknown[]) {
    if (!isObject(item)) return null
    const { name, a, b } = item
    const type = ownTypes.find((known) => known === item.type)
    if (!type || typeof name !== 'string' || typeof a !== 'string' || typeof b !== 'string')
      return null
    if (name.length > ownLimit.nameLength || tooLong(a) || tooLong(b)) return null
    items.push({ id: items.length + 1, name, type, a, b })
  }
  return items
}

/** Reads a saved file. Gives null for anything that is not one, so a bad file changes nothing. */
export function fromFile(text: string, blank: Form): Form | null {
  try {
    const file: unknown = JSON.parse(text)
    if (!isObject(file) || file.app !== 'worth-my-time' || !isObject(file.form)) return null
    const saved = file.form
    const [a, b] = sides.map((side) => readJob(saved[side], blank[side]))
    const own = readOwn(saved.own)
    return a && b && own ? { a, b, own } : null
  } catch {
    return null
  }
}
