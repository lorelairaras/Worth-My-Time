import { describe, expect, it } from 'vitest'
import { estimate, paysAtLeast, withSalary, type Offer } from '../../src/engine/estimate'
import { payroll } from '../../src/engine/payroll'
import { matchingSalary } from '../../src/engine/solve'
import { example } from '../../src/form/example'
import { readOffer } from '../../src/form/validate'
import { onsite, remote } from './offers'

const wage = 22_964.58
const minimum: Offer = { ...onsite, salary: wage, minimumWage: true }

describe('minimum-wage pay', () => {
  it('is free of income tax, with the same contributions', () => {
    const exempt = payroll(wage, 0, true)
    const taxed = payroll(wage)
    expect(taxed.taxYear).toBe(37_285)
    expect(exempt.taxYear).toBe(0)
    expect(exempt.contributions).toBe(taxed.contributions)
    expect(exempt.netYear - taxed.netYear).toBe(37_285)
  })
  it('taxes only what bonuses add above ₱90,000', () => {
    // ₱22,964.58 + ₱400,000 − ₱90,000 = ₱332,964.58, taxed at 15% above ₱250,000.
    const p = payroll(wage, 400_000, true)
    expect([p.regularTaxYear, p.bonusTax, p.taxYear]).toEqual([0, 1_244_469, 1_244_469])
    expect(payroll(wage, 100_000, true).taxYear).toBe(0)
  })
  it('loses the exemption on any other pay', () => {
    expect(estimate(withSalary(minimum, wage)).taxYear).toBe(0)
    expect(estimate(withSalary(minimum, 23_000)).taxYear).toBe(
      estimate({ ...onsite, salary: 23_000 }).taxYear
    )
    expect(estimate(withSalary(minimum, 23_000)).taxYear).toBeGreaterThan(0)
  })
  it('asks for a raise that covers the lost exemption', () => {
    for (let salary = 20_000; salary <= 32_000; salary += 250) {
      const current = estimate({ ...remote, salary, other: 0, days: 26 })
      const offer: Offer = { ...minimum, days: 26, minutes: 30, fare: 0, meals: 0 }
      const match = matchingSalary(current, offer)
      if (paysAtLeast(estimate(offer), current)) expect(match).toBe(wage)
      else {
        let first = Math.floor(wage) + 1
        while (!paysAtLeast(estimate(withSalary(offer, first)), current)) first++
        expect(match).toBe(first)
      }
    }
  })
})

it('never suggests less than the minimum wage offered', () => {
  // SSS takes ₱25 more at ₱20,250, so ₱20,249 would leave more cash.
  const same = { ...remote, other: 0 }
  const current = estimate({ ...same, salary: 20_249 })
  expect(matchingSalary(current, { ...same, salary: 20_250, minimumWage: true })).toBe(20_273)
})

describe('choosing minimum wage in the form', () => {
  const read = (salary: string) => readOffer('b', { ...example.b, kind: 'minimum', salary })
  it('marks the offer', () => {
    expect(read('22,964.58').offer.minimumWage).toBe(true)
    expect(readOffer('b', example.b).offer.minimumWage).toBe(false)
  })
  it('refuses pay no minimum wage reaches', () => {
    expect(read('30,000').problems).toEqual([])
    for (const pay of ['30,000.01', '6,000,000'])
      expect(read(pay).problems.map((p) => p.message)).toEqual([
        'Enter your minimum-wage pay for a month, up to ₱30,000. If you earn more, choose Private.',
      ])
  })
})
