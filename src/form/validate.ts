import type { Mode, Offer } from '../engine/estimate'
import { minimumWageLimit, payRange } from '../engine/rules'
import { en, type Text } from '../text'
import { count } from '../text/format'
import {
  fieldNames,
  fieldOf,
  longestNumber,
  ownFits,
  ownLimit,
  payField,
  workOf,
  type FieldName,
  type Kind,
  type OwnType,
  type Side,
} from './fields'

/** One job as typed. Numbers stay as text until they are checked. */
export type OfferForm = Record<FieldName, string> & { mode: Mode; kind: Kind }

/** A benefit or cost the user added, with an amount for each job. */
export interface OwnItem {
  id: number
  name: string
  type: OwnType
  a: string
  b: string
}
export type Form = Record<Side, OfferForm> & { own: OwnItem[] }

export const ownField = (id: number) => `own-${id}` as const
export interface Problem {
  side: Side
  field: FieldName | ReturnType<typeof ownField>
  label: string
  message: string
}

const amount = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/
export const toNumber = (text: string) =>
  amount.test(text.trim()) ? Number(text.trim().replaceAll(',', '')) : NaN

/** Hidden fields do not count, so their old text cannot cause errors. */
export function isUsed(field: FieldName, { kind, mode }: Pick<OfferForm, 'kind' | 'mode'>) {
  const only = fieldOf(field).kinds
  if (only && !only.includes(kind)) return false
  if (field === 'onsiteDays') return mode === 'hybrid'
  if (field === 'minutes' || field === 'fare' || field === 'meals') return mode !== 'remote'
  return true
}

interface Limits {
  min: number
  max: number
  rule: 'money' | 'whole' | 'quarter'
}

/** Says what is wrong with a typed number, or null when it is fine. */
function checkNumber(text: string, { min, max, rule }: Limits, t: Text): string | null {
  const money = rule === 'money'
  const show = (n: number) => `${money ? '₱' : ''}${count(n)}`
  const say = t.problems
  const range = say.enter(money, show(min), show(max))
  if (!text.trim()) return min === 0 ? `${range} ${say.useZero}` : range
  const value = toNumber(text)
  if (Number.isNaN(value))
    return /^[\d,.]+$/.test(text.trim()) ? say.commas : say.numbersOnly(show(min), show(max))
  if (value < min || value > max) return range
  if (rule === 'whole' && !Number.isInteger(value)) return say.whole
  if (rule === 'quarter' && !Number.isInteger(value * 4)) return say.quarter
  return null
}

function checkField(field: FieldName, form: OfferForm, t: Text): string | null {
  const text = form[field]
  if (field !== 'salary') return checkNumber(text, fieldOf(field), t)
  const limits = { ...payRange[workOf[form.kind]], rule: 'money' as const }
  if (form.kind !== 'minimum') return checkNumber(text, limits, t)
  if (toNumber(text) > minimumWageLimit)
    return t.problems.aboveMinimumWage(`₱${count(minimumWageLimit)}`)
  return checkNumber(text, { ...limits, max: minimumWageLimit }, t)
}

/** Turns one job as typed into numbers, with a list of what needs fixing. */
export function readOffer(
  side: Side,
  form: OfferForm,
  own: OwnItem[] = [],
  t: Text = en
): { offer: Offer; problems: Problem[] } {
  const problems: Problem[] = []
  const add = (field: FieldName, message: string) =>
    problems.push({ side, field, label: t.fields[field].label, message })

  const values = {} as Record<FieldName, number>
  for (const field of fieldNames) {
    const used = isUsed(field, form)
    const message = used ? checkField(field, form, t) : null
    if (message) add(field, message)
    values[field] = used ? toNumber(form[field]) : 0
  }

  const totals: Record<OwnType, number> = { taxed: 0, taxFree: 0, bonus: 0, perk: 0, cost: 0 }
  own.forEach((item, i) => {
    if (!ownFits(item.type, form.kind)) return
    const message = checkNumber(item[side], { min: 0, max: ownLimit.amount, rule: 'money' }, t)
    const label = item.name.trim() || t.own.unnamed(i + 1)
    if (message) problems.push({ side, field: ownField(item.id), label, message })
    totals[item.type] += toNumber(item[side])
  })

  const offer: Offer = {
    ...values,
    salary: values[payField(form.kind)],
    allowance: values.allowance + totals.taxed,
    bonus: values.bonus + totals.bonus,
    other: values.other + totals.cost,
    taxFree: totals.taxFree,
    perks: totals.perk,
    mode: form.mode,
    work: workOf[form.kind],
    minimumWage: form.kind === 'minimum',
  }

  // These compare two answers, so they wait until each one is fine by itself.
  const fine = (...names: FieldName[]) => !problems.some((p) => names.some((n) => n === p.field))
  if (form.mode === 'hybrid' && fine('onsiteDays', 'days') && offer.onsiteDays >= offer.days)
    add('onsiteDays', t.problems.fewerOnsite(offer.days))
  if (form.mode !== 'remote' && fine('minutes') && offer.minutes + offer.hours * 60 > 1_440)
    add('minutes', t.problems.over24)
  if (fine('night', 'hours') && values.night > offer.hours) add('night', t.problems.nightOver)
  if (fine('leave', 'days') && values.leave >= 12 * offer.days) add('leave', t.problems.leaveOver)
  return { offer, problems }
}

/** Adds thousands separators once a value is complete, if the box has room for them. */
export function tidy(text: string) {
  const value = toNumber(text)
  if (Number.isNaN(value)) return text
  const tidied = count(value)
  return tidied.length > longestNumber ? text : tidied
}
