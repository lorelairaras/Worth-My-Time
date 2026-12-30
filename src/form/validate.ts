import type { Mode, Offer } from '../engine/estimate'
import { minimumWageLimit } from '../engine/rules'
import { count } from '../ui/format'
import { fieldNames, fieldOf, type FieldName, type Kind, type Side } from './fields'

export type OfferForm = Record<FieldName, string> & { mode: Mode; kind: Kind }
export type Form = Record<Side, OfferForm>

export interface Problem {
  side: Side
  field: FieldName
  message: string
}

const amount = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/
export const toNumber = (text: string) =>
  amount.test(text.trim()) ? Number(text.trim().replaceAll(',', '')) : NaN

/** Travel fields only count when there is travel, so their old text cannot cause errors. */
export function isUsed(field: FieldName, mode: Mode) {
  if (field === 'office') return mode === 'hybrid'
  if (field === 'minutes' || field === 'fare' || field === 'meals') return mode !== 'remote'
  return true
}

function check(field: FieldName, text: string, minimumWage: boolean): string | null {
  const { min, max: usual, rule } = fieldOf(field)
  const max = minimumWage && field === 'salary' ? minimumWageLimit : usual
  const money = rule === 'money' ? '₱' : ''
  const range = `from ${money}${count(min)} to ${money}${count(max)}`
  const thing = rule === 'money' ? 'an amount' : 'a number'
  if (!text.trim()) return `Enter ${thing} ${range}.${min === 0 ? ' Use 0 if there is none.' : ''}`
  const value = toNumber(text)
  if (Number.isNaN(value)) {
    if (/^[\d,.]+$/.test(text.trim()))
      return 'Check the commas, and use at most two decimal places.'
    return `Use numbers only, ${range}.`
  }
  if (value > max && max !== usual)
    return `Above ₱${count(max)}, choose Private as the kind of work.`
  if (value < min || value > max) return `Enter ${thing} ${range}.`
  if (rule === 'whole' && !Number.isInteger(value)) return 'Use a whole number.'
  if (rule === 'quarter' && !Number.isInteger(value * 4)) return 'Use steps of 0.25, such as 7.5.'
  return null
}

export function readOffer(side: Side, form: OfferForm): { offer: Offer; problems: Problem[] } {
  const problems: Problem[] = []
  const add = (field: FieldName, message: string) => problems.push({ side, field, message })
  const offer = { mode: form.mode, minimumWage: form.kind === 'minimum' } as Offer
  for (const field of fieldNames) {
    const used = isUsed(field, form.mode)
    const message = used ? check(field, form[field], form.kind === 'minimum') : null
    if (message) add(field, message)
    offer[field] = used ? toNumber(form[field]) : 0
  }
  const bad = (field: FieldName) => problems.some((p) => p.field === field)
  if (form.mode === 'hybrid' && !bad('office') && !bad('days') && offer.office >= offer.days)
    add('office', `Use fewer than ${offer.days} onsite days, or choose Onsite.`)
  if (form.mode !== 'remote' && !bad('minutes') && offer.minutes + offer.hours * 60 > 1_440)
    add('minutes', 'Work and travel add up to more than 24 hours.')
  return { offer, problems }
}

/** Adds thousands separators once a value is complete. */
export function tidy(text: string) {
  const value = toNumber(text)
  return Number.isNaN(value) ? text : count(value)
}
