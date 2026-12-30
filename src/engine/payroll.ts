import { rules } from './rules'

/** Every amount in the engine is a whole number of centavos. */
export type Centavos = number

export const toCentavos = (pesos: number): Centavos => Math.round(pesos * 100)
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max))

export function incomeTax(taxable: Centavos): Centavos {
  const [over, base, percent] = rules.tax.findLast(([from]) => taxable >= toCentavos(from)) ?? [
    0, 0, 0,
  ]
  return toCentavos(base) + Math.round(((taxable - toCentavos(over)) * percent) / 100)
}

/** Salary credit for a monthly pay: the nearest step, with the midpoint going up. */
export function sssCredit(basic: Centavos): number {
  const { min, max, step } = rules.sss
  const size = toCentavos(step)
  return clamp(Math.floor((basic + size / 2) / size) * step, min, max)
}

export interface Payroll {
  basic: Centavos
  sss: Centavos
  philHealth: Centavos
  pagIbig: Centavos
  contributions: Centavos
  regularTaxYear: Centavos
  thirteenth: Centavos
  otherBonus: Centavos
  taxableBonus: Centavos
  bonusTax: Centavos
  taxYear: Centavos
  regularNetYear: Centavos
  bonusNet: Centavos
  netYear: Centavos
}

/**
 * A full year with one employer. Minimum-wage basic pay is exempt from income
 * tax; only the part of 13th month and bonuses above the exclusion is taxable.
 */
export function payroll(monthlyBasic: number, annualBonus = 0, minimumWage = false): Payroll {
  const { philHealth: ph, pagIbig: pi } = rules
  const basic = toCentavos(monthlyBasic)
  const sss = sssCredit(basic) * rules.sss.percent
  const philHealth = Math.round(
    (clamp(basic, toCentavos(ph.min), toCentavos(ph.max)) * ph.percent) / 100
  )
  const pagIbig = Math.round(
    (Math.min(basic, toCentavos(pi.max)) *
      (basic <= toCentavos(pi.lowPay) ? pi.lowPercent : pi.percent)) /
      100
  )
  const contributions = sss + philHealth + pagIbig
  const taxable = minimumWage ? 0 : Math.max(0, 12 * (basic - contributions))
  const regularTaxYear = incomeTax(taxable)
  const thirteenth = basic
  const otherBonus = toCentavos(annualBonus)
  const taxableBonus = Math.max(0, thirteenth + otherBonus - toCentavos(rules.bonusExclusion))
  const taxYear = incomeTax(taxable + taxableBonus)
  const bonusTax = taxYear - regularTaxYear
  const regularNetYear = 12 * (basic - contributions) - regularTaxYear
  const bonusNet = thirteenth + otherBonus - bonusTax
  return {
    basic,
    sss,
    philHealth,
    pagIbig,
    contributions,
    regularTaxYear,
    thirteenth,
    otherBonus,
    taxableBonus,
    bonusTax,
    taxYear,
    regularNetYear,
    bonusNet,
    netYear: regularNetYear + bonusNet,
  }
}
