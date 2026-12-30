import type { Form } from './validate'

/** Made-up offers shown on first load. */
export const example: Form = {
  a: {
    kind: 'private',
    mode: 'remote',
    salary: '45,000',
    days: '22',
    hours: '8',
    office: '8',
    minutes: '90',
    fare: '200',
    meals: '150',
    other: '1,500',
    bonus: '0',
    hmo: '15,000',
  },
  b: {
    kind: 'private',
    mode: 'onsite',
    salary: '60,000',
    days: '22',
    hours: '8',
    office: '8',
    minutes: '120',
    fare: '200',
    meals: '150',
    other: '0',
    bonus: '0',
    hmo: '24,000',
  },
}
