/**
 * Employee payroll rules for private-sector workers with fixed monthly pay.
 * Sources and review status: docs/rules-register_v1.1.0.md. Amounts are pesos.
 */
export const rules = {
  version: 'PH-2027.01-r2',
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
} as const

export const salaryRange = { min: 10_000, max: 5_000_000 } as const

/** Stops ordinary pay claiming the exemption by mistake. The register says how it was set. */
export const minimumWageLimit = 30_000
