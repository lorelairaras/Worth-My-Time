import type { Estimate } from '../engine/estimate'
import type { Centavos } from '../engine/payroll'
import { en, type Text } from '../text'
import { count, peso } from '../text/format'

export const monthlyCash = (job: Estimate): Centavos => Math.round(job.regularCashYear / 12)

/** Minutes as hours, with one decimal place at most. */
export const hours = (minutes: number, t: Text) => t.hours(count(minutes / 60, 1))

/** Whole pesos, unless the gap is under one peso and would read as nothing. */
const gap = (centavos: Centavos) =>
  peso(Math.abs(centavos), Math.abs(centavos) < 100 && centavos !== 0 ? 2 : 0)

/** Cash per hour means nothing for a loss: more hours would make it look smaller. */
export const losesMoney = (job: Estimate) => job.cashYear <= 0

/** Rounds a half away from zero, as `peso` does. */
const wholePesos = (centavos: Centavos) =>
  Math.sign(centavos) * Math.round(Math.abs(centavos) / 100) * 100

/** The monthly gap, from the whole pesos on screen. A gap under one peso stays exact. */
function monthGap(a: Estimate, b: Estimate): Centavos {
  const exact = monthlyCash(b) - monthlyCash(a)
  if (Math.abs(exact) < 100) return exact
  return wholePesos(monthlyCash(b)) - wholePesos(monthlyCash(a))
}

/** The answer in one sentence. */
export function verdict(a: Estimate, b: Estimate, t: Text = en): string {
  const say = t.verdict
  if (losesMoney(a) && losesMoney(b)) return say.bothLose
  if (losesMoney(b)) return say.offerLoses
  if (losesMoney(a)) return say.currentLoses
  const month = monthGap(a, b)
  const hour = b.hourly - a.hourly
  const hourGap = peso(Math.abs(hour), 2)
  if (!month && !hour) return say.same
  if (!month) return say.sameMonth(hourGap, hour > 0)
  if (!hour) return say.sameHour(gap(month), month > 0)
  return say.both(gap(month), month > 0, hourGap, hour > 0)
}

/** Short enough for the bar at the bottom of a phone. */
export function shortVerdict(a: Estimate, b: Estimate) {
  const month = monthGap(a, b)
  const hour = b.hourly - a.hourly
  const sign = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '')
  return {
    month: `${sign(month)}${gap(month)}`,
    hour: losesMoney(a) || losesMoney(b) ? null : `${sign(hour)}${peso(Math.abs(hour), 2)}`,
  }
}

/** Text to share. Peso amounts appear only when asked for. */
export function summary(a: Estimate, b: Estimate, withAmounts: boolean, t: Text = en): string {
  const say = t.share
  const change = (from: number, to: number) => {
    const percent = ((to - from) / from) * 100
    const size = count(Math.abs(percent), Math.abs(percent) < 10 ? 1 : 0)
    return size === '0' ? say.aboutTheSame : say.change(size, percent > 0)
  }
  const lines = withAmounts
    ? [
        say.paying(peso(a.basic), peso(b.basic)),
        say.keep(peso(monthlyCash(b)), peso(monthlyCash(a))),
      ]
    : [say.payChange(change(a.basic, b.basic))]
  // A percentage of nothing means nothing, so the line is left out then too.
  if (!losesMoney(a) && !losesMoney(b) && a.hourly > 0)
    lines.push(
      withAmounts
        ? say.hour(peso(b.hourly, 2), peso(a.hourly, 2))
        : say.hourChange(change(a.hourly, b.hourly))
    )
  if (losesMoney(a) || losesMoney(b))
    lines.push(say.loses[!losesMoney(b) ? 'current' : losesMoney(a) ? 'both' : 'offer'])
  const time = Math.round(((b.totalTime - a.totalTime) * 12) / 60)
  const size = Math.abs(time)
  lines.push(time === 0 ? say.sameTime : say.time(size, count(size), time > 0), say.signature)
  return lines.join('\n')
}
