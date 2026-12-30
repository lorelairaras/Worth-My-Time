import { expect, test } from 'vitest'
import { payroll } from '../../src/engine/payroll'

/**
 * The cases in docs/payroll-review-figures_v1.1.0.md. The figures were worked out from the rules
 * register by separate code, so they can disagree with the engine. Pay and bonus are pesos;
 * results are centavos: SSS, PhilHealth, Pag-IBIG, yearly tax, bonus tax, yearly take-home,
 * then whether it is minimum wage.
 */
test.each([
  [18_000, 0, 90_000, 45_000, 20_000, 0, 0, 21_540_000, false],
  [20_000, 150_000, 100_000, 50_000, 20_000, 0, 744_000, 38_216_000, false],
  [25_000, 0, 125_000, 62_500, 20_000, 376_500, 0, 29_633_500, false],
  [34749.8, 0, 172_500, 86_875, 20_000, 2_002_089, 0, 39_820_151, false],
  [35_000, 75_000, 175_000, 87_500, 20_000, 2_041_500, 330_500, 47_238_000, false],
  [60_000, 31_000, 175_000, 150_000, 20_000, 7_822_000, 20_000, 69_118_000, false],
  [100_000, 0, 175_000, 250_000, 20_000, 18_915_000, 250_000, 105_495_000, false],
  [150_000, 0, 175_000, 250_000, 20_000, 33_915_000, 1_500_000, 154_245_000, false],
  [200_000, 100_000, 175_000, 250_000, 20_000, 50_648_000, 6_300_000, 207_712_000, false],
  [800_000, 0, 175_000, 250_000, 20_000, 274_381_000, 24_850_000, 735_429_000, false],
  [22964.58, 0, 115_000, 57_411, 20_000, 0, 0, 27_545_022, true],
  [22964.58, 400_000, 115_000, 57_411, 20_000, 0, 1_244_469, 66_300_553, true],
  [23_500, 0, 117_500, 58_750, 20_000, 126_750, 0, 28_068_250, false],
])(
  '₱%s a month with ₱%s in bonuses',
  (pay, bonus, sss, philHealth, pagIbig, tax, bonusTax, net, minimumWage) => {
    const p = payroll(pay, bonus, minimumWage)
    expect([p.sss, p.philHealth, p.pagIbig, p.regularTaxYear, p.bonusTax, p.netYear]).toEqual([
      sss,
      philHealth,
      pagIbig,
      tax,
      bonusTax,
      net,
    ])
  }
)
