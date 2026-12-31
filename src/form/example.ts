import type { Form, OfferForm } from './validate'

const shared: OfferForm = {
  kind: 'private',
  mode: 'remote',
  salary: '45,000',
  rate: '1,000',
  income: '50,000',
  days: '22',
  hours: '8',
  onsiteDays: '8',
  minutes: '90',
  fare: '200',
  meals: '150',
  other: '1,500',
  bonus: '0',
  hmo: '15,000',
  extra: '0',
  allowance: '0',
  rice: '0',
  night: '0',
  leave: '0',
  signing: '0',
}

/** Made-up offers shown on first load. */
export const example: Form = {
  a: shared,
  b: {
    ...shared,
    mode: 'onsite',
    salary: '60,000',
    minutes: '120',
    other: '0',
    hmo: '24,000',
  },
  own: [],
}
