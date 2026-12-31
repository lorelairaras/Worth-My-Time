import { describe, expect, it } from 'vitest'
import { estimate, paysAtLeast, withSalary, type Offer } from '../../src/engine/estimate'
import { freelancePay, governmentPay, payroll } from '../../src/engine/payroll'
import { matchingSalary } from '../../src/engine/solve'
import { example } from '../../src/form/example'
import { fromFile, toFile } from '../../src/form/file'
import { kinds, ownTypes } from '../../src/form/fields'
import { readOffer, type Form, type OwnItem } from '../../src/form/validate'
import { onsite, remote } from './offers'

// Expected amounts were worked out by hand from the published rules, in pesos.
const pesos = (centavos: number) => centavos / 100

describe('government pay', () => {
  it('uses GSIS, PERA and the standard yearly bonuses', () => {
    const pay = governmentPay(30_000)
    expect([pay.gsis, pay.philHealth, pay.pagIbig, pay.sss].map(pesos)).toEqual([
      2_700, 750, 200, 0,
    ])
    // 12 × (30,000 − 3,650) = 316,200, so tax is 15% of the 66,200 above 250,000.
    expect(pesos(pay.regularTaxYear)).toBe(9_930)
    expect(pesos(pay.governmentBonus)).toBe(70_000)
    expect(pesos(pay.netYear)).toBe(12 * (30_000 + 2_000 - 3_650) - 9_930 + 70_000)
  })
  it('taxes yearly bonuses above ₱90,000', () => {
    expect(pesos(governmentPay(50_000).taxableBonus)).toBe(20_000)
  })
})

describe('freelance pay', () => {
  it('pays both shares and the 8% tax', () => {
    const pay = freelancePay(50_000)
    expect([pay.sss, pay.philHealth, pay.pagIbig].map(pesos)).toEqual([5_280, 2_500, 400])
    expect(pesos(pay.taxYear)).toBe(28_000)
    expect(pesos(pay.netYear)).toBe(473_840)
  })
  it('has a smaller SSS premium and no tax on low income', () => {
    const pay = freelancePay(10_000)
    expect([pay.sss, pay.philHealth, pay.pagIbig, pay.taxYear].map(pesos)).toEqual([
      1_510, 500, 400, 0,
    ])
  })
})

describe('daily pay and extras', () => {
  it('counts each workday as a paid day', () => {
    const daily = estimate({ ...remote, work: 'daily', salary: 1_000 })
    const monthly = estimate({ ...remote, salary: 22_000 })
    expect(daily).toEqual(monthly)
  })
  it('counts allowances for SSS and tax, but not for PhilHealth or 13th month', () => {
    const pay = payroll(20_000, 0, false, { allowance: 5_000 })
    expect([pay.sss, pay.philHealth, pay.thirteenth].map(pesos)).toEqual([1_250, 500, 20_000])
    // 12 × (25,000 − 1,250 − 500 − 200) = 276,600, so tax is 15% of 26,600.
    expect(pesos(pay.regularTaxYear)).toBe(3_990)
  })
  it('keeps rice allowance tax-free up to ₱2,500 and moves the rest to the bonus limit', () => {
    const plain = payroll(100_000)
    const rice = payroll(100_000, 0, false, { rice: 3_000 })
    expect(rice.regularTaxYear).toBe(plain.regularTaxYear)
    expect(pesos(rice.taxableBonus - plain.taxableBonus)).toBe(6_000)
  })
  it('adds 10% for night hours only', () => {
    expect(pesos(payroll(40_000, 0, false, { nightShare: 0.5 }).nightPay)).toBe(2_000)
  })
  it('counts night hours against 8 paid hours when the day includes a break', () => {
    const night = (hours: number) =>
      pesos(estimate({ ...remote, salary: 40_000, hours, night: 8 }).nightPay)
    expect([night(8), night(9), night(12)]).toEqual([4_000, 4_000, 4_000])
  })
  it('treats a 14th month as a bonus', () => {
    expect(payroll(40_000, 0, false, { extraMonths: 1 }).netYear).toBe(
      payroll(40_000, 40_000).netYear
    )
  })
  it('shows a signing bonus without counting it', () => {
    const plain = estimate(onsite)
    const signed = estimate({ ...onsite, signing: 50_000 })
    expect(pesos(signed.signing)).toBe(50_000)
    expect([signed.cashYear, signed.hourly]).toEqual([plain.cashYear, plain.hourly])
  })
  it('takes paid leave off hours, travel and travel costs, never pay', () => {
    const plain = estimate(onsite)
    // 22 days of leave is one of the twelve months.
    const leave = estimate({ ...onsite, leave: 22 })
    expect(leave.netYear).toBe(plain.netYear)
    expect(leave.totalTime).toBe(plain.totalTime * (11 / 12))
    expect(leave.fareMonth).toBe(Math.round(plain.fareMonth * (11 / 12)))
  })
})

describe('the pay to ask for', () => {
  it('counts two jobs with the same pay and hours as equal', () => {
    const job = { ...remote, salary: 45_000, hours: 7.5 }
    const now = estimate({ ...job, days: 1 })
    const offer = estimate({ ...job, days: 3, leave: 24 })
    expect([paysAtLeast(offer, now), paysAtLeast(now, offer)]).toEqual([true, true])
  })
  const current = estimate(remote)
  const offers: Offer[] = [
    { ...onsite, work: 'daily', salary: 1_500 },
    { ...onsite, work: 'government', salary: 40_000 },
    { ...onsite, work: 'freelance', salary: 60_000 },
    { ...onsite, allowance: 3_000, rice: 3_000, night: 4, extra: 1, leave: 15 },
  ]
  it.each(offers)('matches the current job, and one peso less does not: $work', (offer) => {
    const match = matchingSalary(current, offer) ?? 0
    expect(paysAtLeast(estimate(withSalary(offer, match)), current)).toBe(true)
    expect(paysAtLeast(estimate(withSalary(offer, match - 1)), current)).toBe(false)
  })
})

describe('items people add', () => {
  const item = (type: OwnItem['type'], b = '1,000'): OwnItem => ({
    id: 1,
    name: 'X',
    type,
    a: '0',
    b,
  })
  const read = (own: OwnItem[]) => readOffer('b', example.b, own)
  const plain = estimate(read([]).offer)

  it('counts each type the way it says', () => {
    const year = (type: OwnItem['type']) =>
      pesos(estimate(read([item(type)]).offer).cashYear - plain.cashYear)
    expect(year('taxFree')).toBe(12_000)
    expect(year('cost')).toBe(-12_000)
    expect(year('perk')).toBe(0)
    expect(year('bonus')).toBe(1_000)
    // ₱60,000 a month is in the 20% tax step.
    expect(year('taxed')).toBe(9_600)
  })
  it('reports a mistake with the name the person gave', () => {
    expect(read([item('cost', 'x')]).problems).toMatchObject([{ field: 'own-1', label: 'X' }])
  })
  it('works for every kind of work', () => {
    for (const kind of kinds)
      for (const type of ownTypes) {
        const form = { ...example.b, kind, salary: '20,000' }
        const { offer, problems } = readOffer('b', form, [item(type)])
        expect(problems).toEqual([])
        expect(Number.isInteger(estimate(offer).cashYear)).toBe(true)
      }
  })
})

describe('files', () => {
  const form: Form = {
    ...example,
    b: { ...example.b, kind: 'daily', rate: '850' },
    own: [{ id: 1, name: 'Car plan', type: 'perk', a: '0', b: '5,000' }],
  }
  it('opens what it saved', () => {
    expect(fromFile(toFile(form), example)).toEqual(form)
  })
  it('fills a missing part with its starting value', () => {
    const older = toFile(form).replace(/"signing": "0"/g, '"later": "0"')
    expect(fromFile(older, example)).toEqual(form)
  })
  it.each([
    '',
    'not a file',
    'null',
    '{}',
    '{"app":"worth-my-time"}',
    toFile(form).replace('daily', 'pirate'),
    toFile(form).replace('"850"', '850'),
    toFile(form).replace('perk', 'gift'),
    toFile(form).replace('Car plan', 'x'.repeat(41)),
  ])('refuses a file it cannot trust: %#', (text) => {
    expect(fromFile(text, example)).toBeNull()
  })
})
