import {
  estimate,
  paysAtLeast,
  withOnsiteDays,
  withSalary,
  type Estimate,
  type Offer,
} from './estimate'
import { payRange } from './rules'

/** First whole number from `low` to `high` that passes, when passing never stops again. */
function firstPassing(low: number, high: number, passes: (n: number) => boolean): number | null {
  if (!passes(high)) return null
  while (low < high) {
    const middle = Math.floor((low + high) / 2)
    if (passes(middle)) high = middle
    else low = middle + 1
  }
  return low
}

/**
 * First whole-peso pay that keeps the current job's hourly pay under the offer's
 * schedule and costs, in the unit the offer is quoted in. Null when none does.
 *
 * Net pay drops slightly where SSS moves to the next salary credit and where the
 * Pag-IBIG rate goes up, so one search across all pay can miss the first answer.
 * Net pay only rises between those points, so each stretch is searched on its own.
 *
 * A minimum-wage offer cannot go lower, and any raise is taxed in full.
 */
export function matchingSalary(current: Estimate, offer: Offer): number | null {
  if (offer.minimumWage && paysAtLeast(estimate(offer), current)) return offer.salary
  const at = (salary: number) => estimate(withSalary(offer, salary))
  const { min, max } = payRange[offer.work ?? 'employee']
  let low = offer.minimumWage ? Math.floor(offer.salary) + 1 : min
  while (low <= max) {
    const { sssCredit, pagIbigPercent } = at(low)
    const next = firstPassing(low, max, (salary) => {
      const pay = at(salary)
      return pay.sssCredit > sssCredit || pay.pagIbigPercent > pagIbigPercent
    })
    const high = next === null ? max : next - 1
    const found = firstPassing(low, high, (salary) => paysAtLeast(at(salary), current))
    if (found !== null) return found
    low = high + 1
  }
  return null
}

export interface OnsiteDayPoint {
  days: number
  hourly: number
  keepsUp: boolean
}

/** Hourly pay at each possible number of onsite days, other costs unchanged. */
export function byOnsiteDays(current: Estimate, offer: Offer): OnsiteDayPoint[] {
  return Array.from({ length: offer.days + 1 }, (_, days) => {
    const job = estimate(withOnsiteDays(offer, days))
    return { days, hourly: job.hourly, keepsUp: paysAtLeast(job, current) }
  })
}

/** Most onsite days that keep the current hourly pay, or null when none do. */
export const mostOnsiteDays = (current: Estimate, offer: Offer): number | null =>
  byOnsiteDays(current, offer).findLast((point) => point.keepsUp)?.days ?? null
