import { salaryRange } from '../engine/rules'

export const sides = ['a', 'b'] as const
export type Side = (typeof sides)[number]
export const sideName: Record<Side, string> = { a: 'Current job', b: 'New offer' }

export const kinds = {
  private: 'Private',
  minimum: 'Minimum wage',
  government: 'Government',
  freelance: 'Freelance',
  daily: 'Daily paid',
} as const
export type Kind = keyof typeof kinds

type Covered = 'private' | 'minimum'
export const isCovered = (kind: Kind): kind is Covered => kind === 'private' || kind === 'minimum'

/** Shown in place of a result for work the payroll rules here do not describe. */
export const notCovered: Record<Exclude<Kind, Covered>, string> = {
  government:
    'Government employees pay GSIS instead of SSS and have different bonuses, so these figures would be wrong.',
  freelance:
    'Freelancers and contractors pay their own tax and full contributions, and have no guaranteed 13th month.',
  daily:
    'Daily and hourly pay changes with days worked, holidays and overtime, which a fixed monthly estimate cannot show.',
}

export const modes = { remote: 'Remote', hybrid: 'Hybrid', onsite: 'Onsite' } as const

type Rule = 'money' | 'whole' | 'quarter'
interface Field {
  label: string
  hint?: string
  min: number
  max: number
  rule: Rule
  unit?: string
}

export const fields = {
  salary: { label: 'Basic pay each month', ...salaryRange, rule: 'money' },
  days: { label: 'Workdays each month', min: 1, max: 31, rule: 'whole', unit: 'days' },
  hours: {
    label: 'Hours each workday',
    hint: 'Count unpaid breaks if you cannot leave.',
    min: 0.25,
    max: 24,
    rule: 'quarter',
    unit: 'hours',
  },
  office: { label: 'Onsite days each month', min: 1, max: 30, rule: 'whole', unit: 'days' },
  minutes: {
    label: 'Travel time',
    hint: 'There and back, on an onsite day.',
    min: 0,
    max: 1_440,
    rule: 'whole',
    unit: 'min',
  },
  fare: {
    label: 'Fare or fuel',
    hint: 'There and back, on an onsite day.',
    min: 0,
    max: 100_000,
    rule: 'money',
  },
  meals: {
    label: 'Extra food',
    hint: 'What you spend above eating at home.',
    min: 0,
    max: 100_000,
    rule: 'money',
  },
  other: {
    label: 'Other costs each month',
    hint: 'Internet, power, parking, rent near work.',
    min: 0,
    max: 1_000_000,
    rule: 'money',
  },
  bonus: {
    label: 'Other bonuses each year',
    hint: 'Leave out the 13th month. It is added for you.',
    min: 0,
    max: 10_000_000,
    rule: 'money',
  },
  hmo: {
    label: 'HMO value each year',
    hint: 'What the same cover would cost you, not its limit.',
    min: 0,
    max: 10_000_000,
    rule: 'money',
  },
} as const satisfies Record<string, Field>

export type FieldName = keyof typeof fields
export const fieldNames = Object.keys(fields) as FieldName[]
export const fieldOf = (name: FieldName): Field => fields[name]
export const fieldId = (side: Side, name: FieldName | 'kind') => `${side}-${name}`
