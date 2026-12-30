import { payroll, toCentavos, type Centavos, type Payroll } from './payroll'

export type Mode = 'remote' | 'hybrid' | 'onsite'

/** One job. Amounts are pesos as typed; travel and food are per onsite day. */
export interface Offer {
  salary: number
  mode: Mode
  days: number
  hours: number
  office: number
  minutes: number
  fare: number
  meals: number
  other: number
  hmo: number
  bonus: number
  /** Paid exactly the legal minimum, so basic pay is exempt from income tax. */
  minimumWage?: boolean
}

export interface Estimate extends Payroll {
  officeDays: number
  fareMonth: Centavos
  mealsMonth: Centavos
  otherMonth: Centavos
  costMonth: Centavos
  /** Minutes in an average month. */
  workTime: number
  commuteTime: number
  totalTime: number
  /** Twelve regular months after work costs, without 13th month or bonuses. */
  regularCashYear: Centavos
  /** Regular cash plus net 13th month and bonuses. */
  cashYear: Centavos
  hmo: Centavos
  hourly: Centavos
}

export const officeDaysOf = (o: Offer) =>
  o.mode === 'remote' ? 0 : o.mode === 'onsite' ? o.days : o.office

export function estimate(o: Offer): Estimate {
  const pay = payroll(o.salary, o.bonus, o.minimumWage)
  const officeDays = officeDaysOf(o)
  const fareMonth = toCentavos(o.fare) * officeDays
  const mealsMonth = toCentavos(o.meals) * officeDays
  const otherMonth = toCentavos(o.other)
  const costMonth = fareMonth + mealsMonth + otherMonth
  const workTime = Math.round(o.days * o.hours * 60)
  const commuteTime = officeDays * o.minutes
  const totalTime = workTime + commuteTime
  const regularCashYear = pay.regularNetYear - 12 * costMonth
  const cashYear = regularCashYear + pay.bonusNet
  return {
    ...pay,
    officeDays,
    fareMonth,
    mealsMonth,
    otherMonth,
    costMonth,
    workTime,
    commuteTime,
    totalTime,
    regularCashYear,
    cashYear,
    hmo: toCentavos(o.hmo),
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
export const withOfficeDays = (o: Offer, office: number): Offer => ({
  ...o,
  mode: office === 0 ? 'remote' : office === o.days ? 'onsite' : 'hybrid',
  office,
})

/** Compares cash per minute without rounding either side first. */
export const paysAtLeast = (job: Estimate, reference: Estimate) =>
  job.cashYear * reference.totalTime >= reference.cashYear * job.totalTime
