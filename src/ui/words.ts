import type { Estimate } from '../engine/estimate'
import type { Centavos } from '../engine/payroll'
import { count, peso } from './format'

export const monthlyCash = (job: Estimate): Centavos => Math.round(job.regularCashYear / 12)

/** Whole pesos, unless the gap is under one peso and would read as nothing. */
const gap = (centavos: Centavos) =>
  peso(Math.abs(centavos), Math.abs(centavos) < 100 && centavos !== 0 ? 2 : 0)

/** Cash per hour means nothing for a loss: more hours would make it look smaller. */
export const losesMoney = (job: Estimate) => job.cashYear <= 0

export function verdict(a: Estimate, b: Estimate): string {
  if (losesMoney(a) && losesMoney(b))
    return 'With these numbers, both jobs cost you more than they pay.'
  if (losesMoney(b)) return 'With these numbers, the new offer costs you more than it pays.'
  if (losesMoney(a))
    return 'With these numbers, your current job costs you more than it pays. The new offer leaves you ahead.'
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
    hour: losesMoney(a) || losesMoney(b) ? null : `${sign(hour)}${peso(Math.abs(hour), 2)}`,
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
      `After tax, contributions and work costs, I would keep ${peso(monthlyCash(b))} a month instead of ${peso(monthlyCash(a))}.`
    )
  const comparable = !losesMoney(a) && !losesMoney(b)
  if (comparable && withAmounts)
    lines.push(
      `Counting travel, each hour would earn ${peso(b.hourly, 2)} instead of ${peso(a.hourly, 2)}.`
    )
  else if (comparable)
    lines.push(
      `After tax, work costs and travel time, each hour would earn ${change(a.hourly, b.hourly)}.`
    )
  const time = Math.round(((b.totalTime - a.totalTime) * 12) / 60)
  lines.push(
    time === 0
      ? 'Both take about the same time.'
      : `It would take ${count(Math.abs(time))} ${time > 0 ? 'more' : 'fewer'} ${Math.abs(time) === 1 ? 'hour' : 'hours'} a year.`,
    'Estimated with Worth My Time PH.'
  )
  return lines.join('\n')
}
