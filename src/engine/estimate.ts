import {
  freelancePay,
  governmentPay,
  payroll,
  toCentavos,
  type Centavos,
  type Payroll,
} from './payroll'
import type { Work } from './rules'

export type Mode = 'remote' | 'hybrid' | 'onsite'

/** One job. Amounts are pesos as typed; travel and food are per onsite day. */
export interface Offer {
  /** Private monthly pay unless set. */
  work?: Work
  /** Basic pay a month. For daily work, pay for a day. For freelance work, income a month. */
  salary: number
  mode: Mode
  days: number
  hours: number
  onsiteDays: number
  minutes: number
  fare: number
  meals: number
  other: number
  hmo: number
  bonus: number
  /** Paid exactly the legal minimum, so basic pay is exempt from income tax. */
  minimumWage?: boolean
  /** Extra pay for employees of private companies. */
  allowance?: number
  rice?: number
  /** Hours each workday from 10 pm to 6 am. */
  night?: number
  /** Months of extra basic pay a year, such as 1 for a 14th month. */
  extra?: number
  /** Paid once, so it is reported but never counted in yearly or hourly figures. */
  signing?: number
  /** Paid days off a year. They cut hours, travel and travel costs, not pay. */
  leave?: number
  /** Cash each month that is not taxed, such as refunded costs. */
  taxFree?: number
  /** Worth of other benefits a year that are not cash. Reported, never counted. */
  perks?: number
}

export interface Estimate extends Payroll {
  onsiteDays: number
  fareMonth: Centavos
  mealsMonth: Centavos
  otherMonth: Centavos
  costMonth: Centavos
  taxFreeMonth: Centavos
  /** Minutes in an average month. */
  workTime: number
  travelTime: number
  totalTime: number
  /** Twelve regular months after work costs, without 13th month or bonuses. */
  regularCashYear: Centavos
  /** Regular cash plus net 13th month and bonuses. */
  cashYear: Centavos
  hmo: Centavos
  perks: Centavos
  signing: Centavos
  hourly: Centavos
}

export const onsiteDaysOf = (o: Offer) =>
  o.mode === 'remote' ? 0 : o.mode === 'onsite' ? o.days : o.onsiteDays

const regularHours = 8

function payOf(o: Offer): Payroll {
  if (o.work === 'government') return governmentPay(o.salary, o.bonus)
  if (o.work === 'freelance') return freelancePay(o.salary)
  return payroll(o.work === 'daily' ? o.salary * o.days : o.salary, o.bonus, o.minimumWage, {
    allowance: o.allowance,
    rice: o.rice,
    // Only 8 hours of a workday are regular paid hours. A longer day includes unpaid breaks.
    nightShare: Math.min(1, (o.night ?? 0) / Math.min(o.hours, regularHours)),
    extraMonths: o.extra,
  })
}

export function estimate(o: Offer): Estimate {
  const pay = payOf(o)
  // Leave is spread over the year, so an average month has slightly fewer days.
  const worked = 1 - (o.leave ?? 0) / (12 * o.days)
  const onsiteDays = onsiteDaysOf(o)
  const fareMonth = Math.round(toCentavos(o.fare) * onsiteDays * worked)
  const mealsMonth = Math.round(toCentavos(o.meals) * onsiteDays * worked)
  const otherMonth = toCentavos(o.other)
  const taxFreeMonth = toCentavos(o.taxFree ?? 0)
  const costMonth = fareMonth + mealsMonth + otherMonth
  const workTime = o.days * o.hours * 60 * worked
  const travelTime = onsiteDays * o.minutes * worked
  const totalTime = workTime + travelTime
  const regularCashYear = pay.regularNetYear + 12 * (taxFreeMonth - costMonth)
  const cashYear = regularCashYear + pay.bonusNet
  return {
    ...pay,
    onsiteDays,
    fareMonth,
    mealsMonth,
    otherMonth,
    costMonth,
    taxFreeMonth,
    workTime,
    travelTime,
    totalTime,
    regularCashYear,
    cashYear,
    hmo: toCentavos(o.hmo),
    perks: toCentavos(o.perks ?? 0),
    signing: toCentavos(o.signing ?? 0),
    hourly: Math.round((cashYear * 60) / (totalTime * 12)),
  }
}

/** The same job at another basic pay. Any change ends the minimum-wage exemption. */
export const withSalary = (o: Offer, salary: number): Offer => ({
  ...o,
  salary,
  minimumWage: o.minimumWage && salary === o.salary,
})

/** The same job with a different number of onsite days. */
export const withOnsiteDays = (o: Offer, onsiteDays: number): Offer => ({
  ...o,
  mode: onsiteDays === 0 ? 'remote' : onsiteDays === o.days ? 'onsite' : 'hybrid',
  onsiteDays,
})

/**
 * Compares cash per minute without rounding either side first. The tiny allowance covers the
 * decimal error computers make, so two equal jobs always count as equal.
 */
export const paysAtLeast = (job: Estimate, reference: Estimate) => {
  const target = reference.cashYear * job.totalTime
  return job.cashYear * reference.totalTime >= target - Math.abs(target) * 1e-12
}
