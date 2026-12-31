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

/** Amounts are for a month unless the name says otherwise. */
export interface Payroll {
  basic: Centavos
  nightPay: Centavos
  /** Taxed and tax-free allowances together. */
  allowances: Centavos
  sss: Centavos
  gsis: Centavos
  philHealth: Centavos
  pagIbig: Centavos
  contributions: Centavos
  regularTaxYear: Centavos
  thirteenth: Centavos
  /** Mid-year and year-end bonus, cash gift and productivity incentive. */
  governmentBonus: Centavos
  otherBonus: Centavos
  taxableBonus: Centavos
  bonusTax: Centavos
  taxYear: Centavos
  regularNetYear: Centavos
  bonusNet: Centavos
  netYear: Centavos
  /** Net pay dips slightly each time this moves up a step. Zero without SSS. */
  sssCredit: number
  /** Net pay also dips where this goes up. */
  pagIbigPercent: number
}

/** Optional pay on top of basic. Pesos a month, except months of extra pay a year. */
export interface Extras {
  allowance?: number
  rice?: number
  /** Hours from 10 pm to 6 am as a share of all hours worked. */
  nightShare?: number
  extraMonths?: number
}

const percentOf = (amount: Centavos, percent: number) => Math.round((amount * percent) / 100)

const philHealthShare = (basic: Centavos, percent: number) => {
  const { min, max } = rules.philHealth
  return percentOf(clamp(basic, toCentavos(min), toCentavos(max)), percent)
}

const pagIbigShare = (pay: Centavos) => {
  const { lowPay, max, lowPercent, percent } = rules.pagIbig
  const pagIbigPercent = pay <= toCentavos(lowPay) ? lowPercent : percent
  return { pagIbig: percentOf(Math.min(pay, toCentavos(max)), pagIbigPercent), pagIbigPercent }
}

type Parts = Pick<
  Payroll,
  | 'basic'
  | 'nightPay'
  | 'allowances'
  | 'sss'
  | 'gsis'
  | 'philHealth'
  | 'pagIbig'
  | 'thirteenth'
  | 'governmentBonus'
  | 'otherBonus'
  | 'sssCredit'
  | 'pagIbigPercent'
>

/** Adds tax and totals. `taxed` is monthly pay that counts for tax, before contributions. */
function finish(parts: Parts, taxed: Centavos | null, bonusPool: Centavos): Payroll {
  const contributions = parts.sss + parts.gsis + parts.philHealth + parts.pagIbig
  const taxable = taxed === null ? 0 : Math.max(0, 12 * (taxed - contributions))
  const regularTaxYear = incomeTax(taxable)
  const taxableBonus = Math.max(0, bonusPool - toCentavos(rules.bonusExclusion))
  const taxYear = incomeTax(taxable + taxableBonus)
  const bonusTax = taxYear - regularTaxYear
  const pay = parts.basic + parts.nightPay + parts.allowances
  const regularNetYear = 12 * (pay - contributions) - regularTaxYear
  const bonusNet = parts.thirteenth + parts.governmentBonus + parts.otherBonus - bonusTax
  return {
    ...parts,
    contributions,
    regularTaxYear,
    taxableBonus,
    bonusTax,
    taxYear,
    regularNetYear,
    bonusNet,
    netYear: regularNetYear + bonusNet,
  }
}

/**
 * A full year with one private employer. Minimum-wage pay is exempt from income
 * tax; only the part of 13th month and bonuses above the exclusion is taxable.
 */
export function payroll(
  monthlyBasic: number,
  annualBonus = 0,
  minimumWage = false,
  extras: Extras = {}
): Payroll {
  const basic = toCentavos(monthlyBasic)
  const allowance = toCentavos(extras.allowance ?? 0)
  const rice = toCentavos(extras.rice ?? 0)
  const nightPay = percentOf(basic * (extras.nightShare ?? 0), rules.nightPercent)
  // SSS and Pag-IBIG count all pay for the month. PhilHealth counts basic pay only.
  const allPay = basic + allowance + rice + nightPay
  const credit = sssCredit(allPay)
  const otherBonus = toCentavos(annualBonus) + Math.round(basic * (extras.extraMonths ?? 0))
  const riceAbove = 12 * Math.max(0, rice - toCentavos(rules.riceExempt))
  return finish(
    {
      basic,
      nightPay,
      allowances: allowance + rice,
      sss: credit * rules.sss.percent,
      gsis: 0,
      philHealth: philHealthShare(basic, rules.philHealth.percent),
      ...pagIbigShare(allPay),
      thirteenth: basic,
      governmentBonus: 0,
      otherBonus,
      sssCredit: credit,
    },
    minimumWage ? null : basic + allowance + nightPay,
    basic + otherBonus + riceAbove
  )
}

/** A full year as a regular national government employee, with the standard yearly benefits. */
export function governmentPay(monthlyBasic: number, annualBonus = 0): Payroll {
  const { gsisPercent, pera, bonusMonths, cashGift, incentive } = rules.government
  const basic = toCentavos(monthlyBasic)
  const governmentBonus = bonusMonths * basic + toCentavos(cashGift + incentive)
  const otherBonus = toCentavos(annualBonus)
  return finish(
    {
      basic,
      nightPay: 0,
      allowances: toCentavos(pera),
      sss: 0,
      gsis: percentOf(basic, gsisPercent),
      philHealth: philHealthShare(basic, rules.philHealth.percent),
      ...pagIbigShare(basic),
      thirteenth: 0,
      governmentBonus,
      otherBonus,
      sssCredit: 0,
    },
    basic,
    governmentBonus + otherBonus
  )
}

/** A full year of self-employment on the 8% income tax option, which ignores contributions. */
export function freelancePay(monthlyIncome: number): Payroll {
  const { taxPercent, taxFree, sssPercent, injury, philHealthPercent, pagIbigPercent } =
    rules.freelance
  const basic = toCentavos(monthlyIncome)
  const credit = sssCredit(basic)
  const sss = credit * sssPercent + toCentavos(credit < injury.below ? injury.low : injury.high)
  const philHealth = philHealthShare(basic, philHealthPercent)
  const pagIbig = percentOf(Math.min(basic, toCentavos(rules.pagIbig.max)), pagIbigPercent)
  const contributions = sss + philHealth + pagIbig
  const taxYear = percentOf(Math.max(0, 12 * basic - toCentavos(taxFree)), taxPercent)
  const netYear = 12 * (basic - contributions) - taxYear
  return {
    basic,
    nightPay: 0,
    allowances: 0,
    sss,
    gsis: 0,
    philHealth,
    pagIbig,
    contributions,
    regularTaxYear: taxYear,
    thirteenth: 0,
    governmentBonus: 0,
    otherBonus: 0,
    taxableBonus: 0,
    bonusTax: 0,
    taxYear,
    regularNetYear: netYear,
    bonusNet: 0,
    netYear,
    sssCredit: credit,
    pagIbigPercent,
  }
}
