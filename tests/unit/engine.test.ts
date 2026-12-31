import { describe, expect, it, test } from 'vitest'
import { estimate, paysAtLeast, withOnsiteDays, type Offer } from '../../src/engine/estimate'
import { incomeTax, payroll } from '../../src/engine/payroll'
import { byOnsiteDays, matchingSalary, mostOnsiteDays } from '../../src/engine/solve'
import { onsite, remote } from './offers'

const a = estimate(remote)
const b = estimate(onsite)

describe('income tax', () => {
  test.each([
    [250_000, 0, 15],
    [400_000, 22_500, 20],
    [800_000, 102_500, 25],
    [2_000_000, 402_500, 30],
    [8_000_000, 2_202_500, 35],
  ])('at ₱%d and ₱100 above it', (from, owed, rate) => {
    expect(incomeTax(from * 100)).toBe(owed * 100)
    expect(incomeTax((from + 100) * 100)).toBe((owed + rate) * 100)
  })
  it('meets at each bracket edge without a jump', () => {
    for (const edge of [250_000, 400_000, 800_000, 2_000_000, 8_000_000])
      expect(Math.abs(incomeTax(edge * 100) - incomeTax(edge * 100 - 1))).toBeLessThanOrEqual(1)
  })
  it('starts just under ₱22,727 a month', () => {
    // No minimum-wage exemption is applied, so this is where the app's note begins to matter.
    expect(payroll(22_726).taxYear).toBe(0)
    expect(payroll(22_727).taxYear).toBeGreaterThan(0)
    expect(payroll(22_964.58).taxYear).toBe(37_285)
  })
})

describe('contributions', () => {
  it('moves SSS up at every midpoint and stops at the ceiling', () => {
    expect(payroll(5_000).sss).toBe(25_000)
    for (let pay = 5_250; pay <= 34_750; pay += 500) {
      expect(payroll(pay - 0.01).sss).toBe((pay - 250) * 5)
      expect(payroll(pay).sss).toBe((pay + 250) * 5)
    }
    expect(payroll(100_000).sss).toBe(175_000)
  })
  it('applies the PhilHealth floor and ceiling', () => {
    expect([9_000, 45_000, 100_000, 150_000].map((s) => payroll(s).philHealth)).toEqual([
      25_000, 112_500, 250_000, 250_000,
    ])
  })
  it('applies both Pag-IBIG rates and the cap', () => {
    expect([1_500, 2_000, 10_000, 90_000].map((s) => payroll(s).pagIbig)).toEqual([
      1_500, 4_000, 20_000, 20_000,
    ])
  })
})

describe('bonuses', () => {
  it('shares one exclusion between 13th month and other bonuses', () => {
    expect(payroll(60_000, 30_000).taxableBonus).toBe(0)
    const p = payroll(60_000, 31_000)
    expect([p.taxableBonus, p.bonusTax, p.bonusNet]).toEqual([100_000, 20_000, 9_080_000])
  })
  it('taxes a 13th month above the exclusion', () => {
    expect(payroll(110_000).taxableBonus).toBe(2_000_000)
  })
})

describe('estimates', () => {
  it('matches the remote example worked by hand', () => {
    expect([a.contributions, a.taxYear, a.costMonth, a.travelTime, a.cashYear, a.hourly]).toEqual([
      307_500, 4_312_000, 150_000, 0, 48_698_000, 23_058,
    ])
  })
  it('matches the onsite example worked by hand', () => {
    expect([b.taxYear, b.costMonth, b.travelTime, b.cashYear, b.hourly]).toEqual([
      7_822_000, 770_000, 2_640, 56_798_000, 21_514,
    ])
    expect((b.regularCashYear - a.regularCashYear) / 12).toBe(550_000)
  })
  it('charges travel, food and time only on onsite days', () => {
    const h = estimate({ ...onsite, mode: 'hybrid' })
    expect([h.travelTime, h.mealsMonth, h.fareMonth, h.hourly]).toEqual([
      960, 120_000, 160_000, 27_204,
    ])
  })
  it('keeps HMO out of cash, tax and matching terms', () => {
    const none = estimate({ ...onsite, hmo: 0 })
    expect([none.cashYear, none.taxYear, none.hourly]).toEqual([b.cashYear, b.taxYear, b.hourly])
  })
  it('accounts for every centavo in a year, including losses', () => {
    for (const salary of [10_000, 20_249.99, 34_750, 90_000, 155_000, 5_000_000]) {
      const x = estimate({ ...onsite, salary, other: 20_000, bonus: 12_345.67 })
      expect(x.cashYear).toBe(
        13 * x.basic + x.otherBonus - x.taxYear - 12 * (x.contributions + x.costMonth)
      )
      if (salary === 10_000) expect(x.cashYear).toBeLessThan(0)
    }
  })
})

describe('matching terms', () => {
  it('finds the first whole peso that keeps the hourly pay', () => {
    expect(matchingSalary(a, onsite)).toBe(63_933)
    expect(paysAtLeast(estimate({ ...onsite, salary: 63_933 }), a)).toBe(true)
    expect(paysAtLeast(estimate({ ...onsite, salary: 63_932 }), a)).toBe(false)
  })
  it('is not fooled by the drop at an SSS step', () => {
    const job: Offer = { ...remote, salary: 20_249 }
    expect(payroll(20_250).netYear).toBeLessThan(payroll(20_249).netYear)
    expect(matchingSalary(estimate(job), job)).toBe(20_249)
  })
  it('agrees with checking every salary in turn', () => {
    for (const salary of [15_300, 24_700, 31_250, 40_010]) {
      const current = estimate({ ...remote, salary })
      const found = matchingSalary(current, onsite)
      let first = 10_000
      while (!paysAtLeast(estimate({ ...onsite, salary: first }), current)) first++
      expect(found).toBe(first)
    }
  })
  it('is not fooled by the drop where the Pag-IBIG rate doubles', () => {
    // Pag-IBIG goes from 1% to 2% above ₱1,500 a month, which two days at ₱750 reach exactly.
    const job: Offer = { ...remote, work: 'daily', days: 2, salary: 748, hmo: 0, other: 0 }
    expect(payroll(1_501).netYear).toBeLessThan(payroll(1_500).netYear)
    expect(matchingSalary(estimate(job), job)).toBe(748)
  })
  it('counts allowances toward that Pag-IBIG limit', () => {
    const job: Offer = {
      ...remote,
      work: 'daily',
      days: 1,
      salary: 1_046,
      allowance: 453,
      other: 108,
    }
    expect(matchingSalary(estimate(job), job)).toBe(1_046)
  })
  it('agrees with checking every daily rate in turn for a few days a month', () => {
    for (const days of [1, 2, 3, 4, 5, 6]) {
      const job: Offer = { ...remote, work: 'daily', days, hmo: 0, other: 0 }
      // Worked out once for each rate, because doing it for every pair takes seconds.
      const every = Array.from({ length: 1_401 }, (_, n) => estimate({ ...job, salary: 300 + n }))
      for (const [n, current] of every.entries()) {
        if (n % 7) continue
        const first = 300 + every.findIndex((pay) => paysAtLeast(pay, current))
        const found = matchingSalary(current, { ...job, salary: 300 + n })
        expect(found, `${days} days at ₱${300 + n}`).toBe(first)
      }
    }
  })
  it('gives up above the supported range', () => {
    const rich = estimate({ ...remote, salary: 5_000_000 })
    expect(matchingSalary(rich, onsite)).toBeNull()
  })
  it('finds the most onsite days', () => {
    expect(mostOnsiteDays(a, onsite)).toBe(17)
    expect(mostOnsiteDays(a, { ...onsite, salary: 12_000 })).toBeNull()
    expect(mostOnsiteDays(a, { ...onsite, salary: 120_000 })).toBe(22)
  })
  it('covers no onsite days through every workday', () => {
    const points = byOnsiteDays(a, onsite)
    expect(points.map((p) => p.days)).toEqual(Array.from({ length: 23 }, (_, i) => i))
    expect(points[22]?.hourly).toBe(b.hourly)
    expect(withOnsiteDays(onsite, 0).mode).toBe('remote')
  })
})
