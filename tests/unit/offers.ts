import type { Offer } from '../../src/engine/estimate'

export const remote: Offer = {
  salary: 45_000,
  mode: 'remote',
  days: 22,
  hours: 8,
  onsiteDays: 8,
  minutes: 90,
  fare: 200,
  meals: 150,
  other: 1_500,
  hmo: 15_000,
  bonus: 0,
}
export const onsite: Offer = {
  ...remote,
  salary: 60_000,
  mode: 'onsite',
  minutes: 120,
  other: 0,
  hmo: 24_000,
}
