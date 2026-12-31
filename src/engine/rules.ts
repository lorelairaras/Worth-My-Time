/**
 * Payroll and tax rules by kind of work.
 * Sources and review status: docs/rules-register_v1.2.0.md. Amounts are pesos.
 */
export const rules = {
  version: 'PH-2027.01-r3',
  reviewed: '31 December 2026',
  /** Annual income tax: over this amount, tax so far, rate on the excess in percent. */
  tax: [
    [0, 0, 0],
    [250_000, 0, 15],
    [400_000, 22_500, 20],
    [800_000, 102_500, 25],
    [2_000_000, 402_500, 30],
    [8_000_000, 2_202_500, 35],
  ],
  bonusExclusion: 90_000,
  sss: { min: 5_000, max: 35_000, step: 500, percent: 5 },
  philHealth: { min: 10_000, max: 100_000, percent: 2.5 },
  pagIbig: { lowPay: 1_500, max: 10_000, lowPercent: 1, percent: 2 },
  /** Rice allowance a month that is tax-free on its own. The rest counts as a bonus. */
  riceExempt: 2_500,
  /** Legal extra pay for hours from 10 pm to 6 am. */
  nightPercent: 10,
  government: { gsisPercent: 9, pera: 2_000, bonusMonths: 2, cashGift: 5_000, incentive: 5_000 },
  /** The member pays both shares, plus a small work-injury premium to SSS. */
  freelance: {
    taxPercent: 8,
    taxFree: 250_000,
    sssPercent: 15,
    injury: { below: 15_000, low: 10, high: 30 },
    philHealthPercent: 5,
    pagIbigPercent: 4,
  },
} as const

/** How a job pays. "Employee" is a private company paying by the month. */
export type Work = 'employee' | 'daily' | 'government' | 'freelance'

/**
 * Pay accepted for each, in pesos: a month's basic pay, a day's pay, or a month's income.
 * Freelance income stops at ₱3 million a year, where the 8% option ends.
 */
export const payRange: Record<Work, { min: number; max: number }> = {
  employee: { min: 10_000, max: 5_000_000 },
  daily: { min: 300, max: 100_000 },
  government: { min: 10_000, max: 1_000_000 },
  freelance: { min: 5_000, max: 250_000 },
}

/** Stops ordinary pay claiming the exemption by mistake. The register says how it was set. */
export const minimumWageLimit = 30_000
