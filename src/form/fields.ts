import type { Mode } from '../engine/estimate'
import { payRange, type Work } from '../engine/rules'

export const sides = ['a', 'b'] as const
export type Side = (typeof sides)[number]

export const kinds = ['private', 'minimum', 'daily', 'government', 'freelance'] as const
export type Kind = (typeof kinds)[number]
export const modes = ['remote', 'hybrid', 'onsite'] as const satisfies Mode[]

export const workOf: Record<Kind, Work> = {
  private: 'employee',
  minimum: 'employee',
  daily: 'daily',
  government: 'government',
  freelance: 'freelance',
}

export type Unit = 'days' | 'hours' | 'minutes' | 'months'
interface Field {
  min: number
  max: number
  rule: 'money' | 'whole' | 'quarter'
  unit?: Unit
  /** Kinds of work that use the field. All of them unless listed. */
  kinds?: readonly Kind[]
}

const privateJobs = ['private', 'minimum', 'daily'] as const
const employees = [...privateJobs, 'government'] as const

export const fields = {
  salary: { ...payRange.employee, rule: 'money', kinds: ['private', 'minimum', 'government'] },
  rate: { ...payRange.daily, rule: 'money', kinds: ['daily'] },
  income: { ...payRange.freelance, rule: 'money', kinds: ['freelance'] },
  days: { min: 1, max: 31, rule: 'whole', unit: 'days' },
  onsiteDays: { min: 1, max: 30, rule: 'whole', unit: 'days' },
  hours: { min: 0.25, max: 24, rule: 'quarter', unit: 'hours' },
  minutes: { min: 0, max: 1_440, rule: 'whole', unit: 'minutes' },
  fare: { min: 0, max: 100_000, rule: 'money' },
  meals: { min: 0, max: 100_000, rule: 'money' },
  other: { min: 0, max: 1_000_000, rule: 'money' },
  bonus: { min: 0, max: 10_000_000, rule: 'money', kinds: employees },
  hmo: { min: 0, max: 10_000_000, rule: 'money', kinds: employees },
  extra: { min: 0, max: 12, rule: 'quarter', unit: 'months', kinds: privateJobs },
  // Taxed allowances would complicate the minimum-wage exemption, so they are left out there.
  allowance: { min: 0, max: 1_000_000, rule: 'money', kinds: ['private', 'daily'] },
  rice: { min: 0, max: 100_000, rule: 'money', kinds: privateJobs },
  night: { min: 0, max: 8, rule: 'quarter', unit: 'hours', kinds: privateJobs },
  leave: { min: 0, max: 120, rule: 'whole', unit: 'days', kinds: employees },
  signing: { min: 0, max: 10_000_000, rule: 'money', kinds: privateJobs },
} as const satisfies Record<string, Field>

export type FieldName = keyof typeof fields
/** Characters in a number box, commas included. Saved files keep to it too. */
export const longestNumber = 14
export const fieldNames = Object.keys(fields) as FieldName[]
export const fieldOf = (name: FieldName): Field => fields[name]
export const fieldId = (side: Side, name: FieldName | 'kind' | `own-${number}`) => `${side}-${name}`

/** The field that holds the pay itself. */
export const payField = (kind: Kind): 'salary' | 'rate' | 'income' =>
  kind === 'daily' ? 'rate' : kind === 'freelance' ? 'income' : 'salary'

/** Kept out of sight until opened. All start at zero, so skipping them changes nothing. */
export const moreFields = ['extra', 'allowance', 'rice', 'night', 'leave', 'signing'] as const

/**
 * Benefits and costs people add themselves. Each one says how it counts,
 * because that decides the tax and whether it is money you can spend.
 */
export const ownTypes = ['perk', 'taxFree', 'taxed', 'bonus', 'cost'] as const
export type OwnType = (typeof ownTypes)[number]
export const ownLimit = { items: 10, nameLength: 40, amount: 10_000_000 } as const

/** Taxed cash and bonuses need an employer who runs payroll. The rest suit any job. */
export const ownFits = (type: OwnType, kind: Kind) =>
  type === 'taxed'
    ? kind === 'private' || kind === 'daily'
    : type === 'bonus'
      ? kind !== 'freelance'
      : true
