import type { Kind } from '../../form/fields'
import { payField } from '../../form/fields'
import type { Text } from '../../text'
import { count, pesos } from '../../text/format'

/** What a message can ask for. All but the last are about the new offer. */
export type Ask = 'tried' | 'either' | 'pay' | 'days' | 'allowance'

/** Pay in pesos and onsite days each month. Days are left out for a remote offer. */
export interface Deal {
  pay: number
  days?: number
}

export interface Suggestions {
  kind: Kind
  workdays: number
  offered: Deal
  /** Where the sliders are now. */
  tried: Deal
  /** True when each hour earns more under the slider terms than under the offer. */
  triedIsBetter: boolean
  /** The pay and the onsite days that match the current job. Null when there is nothing to ask. */
  matchingPay: number | null
  matchingDays: number | null
}

/**
 * The messages that make sense now, the most useful first. Never one that leaves the person
 * worse off: a little more pay can cost more in travel, or end the minimum-wage tax exemption.
 * Nothing is suggested about an offer when the current job already costs more than it pays.
 */
export function asksFor(s: Suggestions | null): Ask[] {
  if (!s) return ['allowance']
  const { offered } = s
  const pay = s.matchingPay !== null && s.matchingPay > offered.pay
  const days = s.matchingDays !== null && s.matchingDays < (offered.days ?? 0)
  const asks: Ask[] = []
  // At an SSS step, slightly less pay can earn slightly more per hour. Nobody asks for less pay alone.
  const onlyLessPay = s.tried.pay < offered.pay && (s.tried.days ?? 0) >= (offered.days ?? 0)
  if (s.triedIsBetter && !onlyLessPay) asks.push('tried')
  if (pay && days) asks.push('either')
  if (pay) asks.push('pay')
  if (days) asks.push('days')
  return [...asks, 'allowance']
}

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/**
 * A message to edit and send. It never mentions the current job's pay, because that
 * can weaken a request. Parts to fill in are in square brackets.
 */
export function writeMessage(ask: Ask, s: Suggestions | null, t: Text): string {
  const say = t.message
  if (ask === 'allowance' || !s) return [say.greeting, ...say.allowance, say.closing].join('\n\n')

  const { offered, tried } = s
  const amount = (pay: number) => say.amount[payField(s.kind)](pesos(pay))
  const schedule = (days: number) =>
    days === 0
      ? say.remote
      : days === s.workdays
        ? say.onsite
        : say.someDays(t.onsiteDays(days, count(days)))
  const askPay = (pay: number) => say.askPay(amount(pay), pesos(offered.pay))
  const askDays = (days: number) => say.askDays(schedule(days), amount(offered.pay))

  const request = () => {
    if (ask === 'pay') return askPay(s.matchingPay ?? offered.pay)
    if (ask === 'days') return askDays(s.matchingDays ?? 0)
    if (ask === 'either')
      return [
        say.askEither,
        `- ${capital(say.payOption(amount(s.matchingPay ?? offered.pay)))}`,
        `- ${capital(say.daysOption(schedule(s.matchingDays ?? 0), amount(offered.pay)))}`,
      ].join('\n')
    if (tried.days === undefined || tried.days === offered.days) return askPay(tried.pay)
    if (tried.pay === offered.pay) return askDays(tried.days)
    return say.askBoth(amount(tried.pay), schedule(tried.days))
  }
  // Travel is no reason when the request itself adds onsite days.
  const travelCounts = !!offered.days && !(ask === 'tried' && (tried.days ?? 0) > offered.days)
  return [
    say.greeting,
    say.thanks,
    request(),
    travelCounts ? say.becauseTravel : say.becauseTime,
    say.discuss,
    say.closing,
  ].join('\n\n')
}

/** True while a part in square brackets is still there. */
export const hasBlanks = (message: string) => /\[[^\]]+\]/.test(message)
