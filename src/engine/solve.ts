import { estimate, paysAtLeast, withOfficeDays, type Estimate, type Offer } from './estimate'
import { payroll } from './payroll'
import { rules, salaryRange } from './rules'

/**
 * First whole-peso monthly salary that keeps the current job's hourly pay under
 * the offer's schedule and costs. Null when even the highest salary falls short.
 *
 * Net pay drops slightly each time SSS moves to the next salary credit, so one
 * search across all salaries can miss the first answer. Net pay only rises
 * inside a credit step, so each step is searched on its own.
 *
 * A minimum-wage offer cannot go lower, and any raise is taxed in full.
 */
export function matchingSalary(current: Estimate, offer: Offer): number | null {
  const asOffered = estimate(offer)
  if (offer.minimumWage && paysAtLeast(asOffered, current)) return offer.salary
  const { costMonth, totalTime } = asOffered
  const needed = Math.ceil((current.cashYear * totalTime) / current.totalTime)
  const enough = (salary: number) => payroll(salary, offer.bonus).netYear - 12 * costMonth >= needed

  const { min, max, step } = rules.sss
  let low: number = offer.minimumWage ? Math.floor(offer.salary) + 1 : salaryRange.min
  for (let credit: number = min; credit <= max; credit += step) {
    let high = credit === max ? salaryRange.max : credit + step / 2 - 1
    if (high < low) continue
    if (!enough(high)) {
      low = high + 1
      continue
    }
    while (low < high) {
      const middle = Math.floor((low + high) / 2)
      if (enough(middle)) high = middle
      else low = middle + 1
    }
    return low
  }
  return null
}

export interface OfficeDayPoint {
  days: number
  hourly: number
  keepsUp: boolean
}

/** Hourly pay at each possible number of onsite days, other costs unchanged. */
export function byOfficeDays(current: Estimate, offer: Offer): OfficeDayPoint[] {
  return Array.from({ length: offer.days + 1 }, (_, days) => {
    const job = estimate(withOfficeDays(offer, days))
    return { days, hourly: job.hourly, keepsUp: paysAtLeast(job, current) }
  })
}

/** Most onsite days that keep the current hourly pay, or null when none do. */
export const mostOfficeDays = (current: Estimate, offer: Offer): number | null =>
  byOfficeDays(current, offer).findLast((point) => point.keepsUp)?.days ?? null
