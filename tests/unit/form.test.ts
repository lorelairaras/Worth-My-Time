import { describe, expect, it, test } from 'vitest'
import { estimate } from '../../src/engine/estimate'
import { example } from '../../src/form/example'
import { fromFile, toFile } from '../../src/form/file'
import { readOffer, tidy, toNumber, type OfferForm } from '../../src/form/validate'
import { peso } from '../../src/text/format'
import { monthlyCash, shortVerdict, summary, verdict } from '../../src/ui/words'
import { onsite, remote } from './offers'

const read = (change: Partial<OfferForm>) => readOffer('b', { ...example.b, ...change })
const fieldsWrong = (change: Partial<OfferForm>) => read(change).problems.map((p) => p.field)

describe('reading the form', () => {
  it('turns the example into the two test offers', () => {
    const { offer, problems } = readOffer('a', example.a)
    expect(problems).toEqual([])
    expect(estimate(offer).cashYear).toBe(estimate(remote).cashYear)
    expect(estimate(read({}).offer).cashYear).toBe(estimate(onsite).cashYear)
  })
  test.each(['', ' ', 'abc', '-5', '1e5', '45,00', '45.123', '₱45000', '9,999', '5,000,001'])(
    'rejects %j as a salary',
    (salary) => {
      expect(fieldsWrong({ salary })).toEqual(['salary'])
    }
  )
  test.each([
    ['45000', 45_000],
    ['45,000.50', 45_000.5],
    [' 45,000 ', 45_000],
  ])('accepts %j', (text, value) => {
    expect(toNumber(text)).toBe(value)
  })
  it('limits days and hours', () => {
    expect(fieldsWrong({ days: '22.5' })).toEqual(['days'])
    expect(fieldsWrong({ hours: '7.3' })).toEqual(['hours'])
    expect(fieldsWrong({ hours: '7.75' })).toEqual([])
    expect(fieldsWrong({ hours: '23' })).toEqual(['minutes'])
  })
  it('needs fewer onsite days than workdays for hybrid', () => {
    expect(fieldsWrong({ mode: 'hybrid', onsiteDays: '22' })).toEqual(['onsiteDays'])
    expect(fieldsWrong({ mode: 'hybrid', onsiteDays: '21' })).toEqual([])
    const oneDay = read({ mode: 'hybrid', days: '1', onsiteDays: '1' })
    expect(oneDay.problems[0]?.message).toBe('With 1 workday, choose Remote or Onsite.')
  })
  it('ignores travel fields that remote work hides', () => {
    const { offer, problems } = read({ mode: 'remote', minutes: 'x', fare: '', onsiteDays: '99' })
    expect(problems).toEqual([])
    expect([offer.minutes, offer.fare, offer.onsiteDays]).toEqual([0, 0, 0])
  })
  it('adds separators only to complete values', () => {
    expect([tidy('60000'), tidy('60000.5'), tidy('6o')]).toEqual(['60,000', '60,000.5', '6o'])
  })
  it('can open any file it saves, even with a number typed far too long', () => {
    const salary = tidy('999999999999')
    const form = { ...example, b: { ...example.b, salary } }
    expect(fromFile(toFile(form), example)).toEqual(form)
    // Files from before this limit could hold the commas as well.
    const older = { ...example, b: { ...example.b, salary: '999,999,999,999' } }
    expect(fromFile(toFile(older), example)).toEqual(older)
  })
})

describe('wording', () => {
  const a = estimate(remote)
  const b = estimate(onsite)
  it('says so when month and hour disagree', () => {
    expect(verdict(a, b)).toBe(
      'The new offer leaves you ₱5,500 more each month, but pays ₱15.44 less per hour.'
    )
    expect(verdict(b, a)).toBe(
      'The new offer leaves you ₱5,500 less each month, but pays ₱15.44 more per hour.'
    )
    expect(verdict(a, estimate({ ...onsite, mode: 'hybrid' }))).toContain(
      'more each month and pays'
    )
    expect(verdict(a, a)).toContain('Both jobs')
  })
  it('gives the same monthly gap as the two amounts shown', () => {
    // ₱36,832 and ₱42,339 are shown. The exact gap would round to ₱5,508.
    const offer = estimate({ ...onsite, salary: 60_010 })
    expect(verdict(a, offer)).toContain('₱5,507 more each month')
    expect(shortVerdict(a, offer).month).toBe('+₱5,507')
    // −₱3,700.50 is shown as −₱3,701, so a half rounds away from zero here too.
    const below = estimate({ ...remote, salary: 20_000, bonus: 200_000, other: 22_000.5 })
    expect(peso(monthlyCash(below))).toBe('−₱3,701')
    expect(shortVerdict(a, below).month).toBe('−₱40,533')
  })
  it('leaves every peso amount out of the private summary', () => {
    const text = summary(a, b, false)
    expect(text).not.toMatch(/₱|45|60|230|215/)
    expect(text).toContain('33% more')
    expect(text).toContain('6.7% less')
    expect(text).toContain('528 more hours a year')
    expect(summary(a, b, true)).toContain('₱60,000')
  })
  it('gives no percentage when a job loses money', () => {
    const loss = estimate({ ...remote, other: 90_000 })
    expect(summary(loss, b, false)).not.toContain('each hour')
    expect(summary(loss, b, false)).toContain('My job costs more than it pays.')
    expect(summary(b, loss, false)).toContain('The offer costs more than it pays.')
    expect(summary(loss, loss, false)).toContain('Both jobs cost more than they pay.')
  })
  it('gives no percentage when hourly pay rounds to nothing', () => {
    const text = summary({ ...a, hourly: 0 }, b, false)
    expect(text).not.toMatch(/∞|NaN|each hour/)
    expect(text).toContain('more hours a year')
  })
  it('does not compare hourly pay when a job loses money', () => {
    const lossA = estimate({ ...onsite, salary: 20_000, other: 30_000, minutes: 0 })
    const lossB = estimate({ ...onsite, salary: 20_000, other: 30_000, minutes: 180 })
    expect(verdict(lossA, lossB)).toBe('With these numbers, both jobs cost you more than they pay.')
    expect(verdict(a, lossB)).toContain('the new offer costs you more than it pays')
    expect(verdict(lossA, b)).toContain('your current job costs you more than it pays')
    expect(shortVerdict(a, lossB).hour).toBeNull()
    expect(summary(lossA, lossB, true)).not.toContain('each hour')
  })
  it('does not report a rounding-size time difference', () => {
    const oneDay = { ...onsite, mode: 'hybrid', onsiteDays: 1 } as const
    const near = summary(
      estimate({ ...oneDay, minutes: 1 }),
      estimate({ ...oneDay, minutes: 2 }),
      false
    )
    expect(near).toContain('about the same time')
    const hour = summary(
      estimate({ ...oneDay, minutes: 0 }),
      estimate({ ...oneDay, minutes: 5 }),
      false
    )
    expect(hour).toContain('1 more hour a year')
  })
  it('explains misplaced commas and extra decimals', () => {
    expect(read({ salary: '45,00' }).problems[0]?.message).toContain('Check the commas')
    expect(read({ salary: 'abc' }).problems[0]?.message).toContain('Use numbers only')
  })
  it('never prints a negative zero', () => {
    expect([peso(-20), peso(-20, 2), peso(-150_000)]).toEqual(['₱0', '−₱0.20', '−₱1,500'])
  })
})
