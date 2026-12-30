import type { Estimate } from '../engine/estimate'
import type { Centavos } from '../engine/payroll'
import { count, peso } from './format'

export const monthlyCash = (job: Estimate): Centavos => Math.round(job.regularCashYear / 12)

/** Whole pesos, unless the gap is under one peso and would read as nothing. */
const gap = (centavos: Centavos) =>
  peso(Math.abs(centavos), Math.abs(centavos) < 100 && centavos !== 0 ? 2 : 0)

export function verdict(a: Estimate, b: Estimate): string {
  const month = monthlyCash(b) - monthlyCash(a)
  const hour = b.hourly - a.hourly
  const hourGap = peso(Math.abs(hour), 2)
  if (!month && !hour) return 'Both jobs leave you the same each month and pay the same per hour.'
  if (!month)
    return `Both jobs leave you the same each month, but the new offer pays ${hourGap} ${hour > 0 ? 'more' : 'less'} per hour.`
  const start = `The new offer leaves you ${gap(month)} ${month > 0 ? 'more' : 'less'} each month`
  if (!hour) return `${start} and pays the same per hour.`
  const agree = month > 0 === hour > 0
  return `${start}${agree ? ' and' : ', but'} pays ${hourGap} ${hour > 0 ? 'more' : 'less'} per hour.`
}

/** Short enough for the bar at the bottom of a phone. */
export function shortVerdict(a: Estimate, b: Estimate) {
  const month = monthlyCash(b) - monthlyCash(a)
  const hour = b.hourly - a.hourly
  const sign = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '')
  return {
    month: `${sign(month)}${gap(month)}`,
    hour: `${sign(hour)}${peso(Math.abs(hour), 2)}`,
  }
}

const change = (from: number, to: number) => {
  const percent = ((to - from) / from) * 100
  const size = count(Math.abs(percent), Math.abs(percent) < 10 ? 1 : 0)
  return size === '0' ? 'about the same' : `${size}% ${percent > 0 ? 'more' : 'less'}`
}

/** Text to share. Peso amounts appear only when asked for. */
export function summary(a: Estimate, b: Estimate, withAmounts: boolean): string {
  const lines = [
    withAmounts
      ? `I compared a job paying ${peso(a.basic)} a month with an offer of ${peso(b.basic)}.`
      : `I compared my job with an offer whose basic pay is ${change(a.basic, b.basic)}.`,
  ]
  if (withAmounts)
    lines.push(
      `After tax, contributions and work costs, I would keep ${peso(monthlyCash(b))} a month instead of ${peso(monthlyCash(a))}.`,
      `Counting travel, each hour would earn ${peso(b.hourly, 2)} instead of ${peso(a.hourly, 2)}.`
    )
  else if (a.cashYear > 0 && b.cashYear > 0)
    lines.push(
      `After tax, work costs and travel time, each hour would earn ${change(a.hourly, b.hourly)}.`
    )
  const time = ((b.totalTime - a.totalTime) * 12) / 60
  lines.push(
    time === 0
      ? 'Both take the same time.'
      : `It would take ${count(Math.abs(time), 0)} ${time > 0 ? 'more' : 'fewer'} hours a year.`,
    'Estimated with Worth My Time PH.'
  )
  return lines.join('\n')
}
