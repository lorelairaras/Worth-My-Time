import { expect, test } from 'vitest'
import { en } from '../../src/text/en'
import { fil } from '../../src/text/fil'
import { asksFor, hasBlanks, writeMessage, type Suggestions } from '../../src/ui/terms/messages'

/** The example offer: ₱60,000 onsite. The sliders have not moved. */
const example: Suggestions = {
  kind: 'private',
  workdays: 22,
  offered: { pay: 60_000, days: 22 },
  tried: { pay: 60_000, days: 22 },
  triedIsBetter: false,
  matchingPay: 63_933,
  matchingDays: 17,
}

test('offers the messages that fit, and always the one for the current job', () => {
  expect(asksFor(example)).toEqual(['either', 'pay', 'days', 'allowance'])
  expect(asksFor({ ...example, triedIsBetter: true })[0]).toBe('tried')
  expect(asksFor({ ...example, matchingDays: null })).toEqual(['pay', 'allowance'])
  expect(asksFor({ ...example, matchingPay: null, matchingDays: null })).toEqual(['allowance'])
  expect(asksFor(null)).toEqual(['allowance'])
})

test('never suggests a message that leaves the person worse off', () => {
  // More pay, but more travel or tax: the sliders say each hour earns less.
  const worse = { ...example, tried: { pay: 60_100, days: 22 }, triedIsBetter: false }
  expect(asksFor(worse)).not.toContain('tried')
  // Less pay can earn a little more per hour at an SSS step, but nobody asks for less.
  const less = { ...example, triedIsBetter: true, tried: { pay: 59_900, days: 22 } }
  expect(asksFor(less)).not.toContain('tried')
  // Less pay for fewer onsite days is a fair trade.
  expect(asksFor({ ...less, tried: { pay: 59_900, days: 10 } })[0]).toBe('tried')
  // Matching pay can sit just under the offer, at a step in SSS contributions.
  expect(asksFor({ ...example, matchingPay: 59_900 })).not.toContain('pay')
  expect(asksFor({ ...example, matchingDays: 22 })).not.toContain('days')
})

test('names the terms being asked for', () => {
  expect(writeMessage('pay', example, en)).toContain(
    'Could you offer basic pay of ₱63,933 a month, instead of ₱60,000?'
  )
  expect(writeMessage('days', example, en)).toContain(
    'Could you offer 17 onsite days a month at most, with the rest remote? The offered basic pay of ₱60,000 a month works for me.'
  )
  expect(writeMessage('days', { ...example, matchingDays: 0 }, en)).toContain(
    'a fully remote schedule'
  )
  expect(writeMessage('either', example, en)).toContain(
    '- Basic pay of ₱63,933 a month, on the offered schedule\n- 17 onsite days a month at most'
  )
  const daily = { ...example, kind: 'daily' as const, matchingPay: 900 }
  expect(writeMessage('pay', daily, en)).toContain('₱900 a day')
})

test('uses the slider terms that changed', () => {
  const tried = (pay: number, days: number) =>
    writeMessage('tried', { ...example, tried: { pay, days } }, en)
  expect(tried(65_000, 22)).toContain('₱65,000 a month, instead of ₱60,000')
  expect(tried(60_000, 10)).toContain('10 onsite days a month at most')
  expect(tried(62_000, 10)).toContain('₱62,000 a month, and 10 onsite days')
  const moreOnsite = writeMessage(
    'tried',
    { ...example, offered: { pay: 60_000, days: 8 }, tried: { pay: 90_000, days: 22 } },
    en
  )
  expect(moreOnsite).toContain('₱90,000 a month, and a fully onsite schedule')
  expect(moreOnsite).not.toContain('travel')
})

test('a remote offer does not mention travel', () => {
  const remote = {
    ...example,
    offered: { pay: 60_000 },
    tried: { pay: 65_000 },
    matchingDays: null,
  }
  const text = writeMessage('tried', remote, en)
  expect(text).toContain('₱65,000 a month, instead of ₱60,000')
  expect(text).not.toMatch(/travel|onsite/)
})

test.each([
  ['English', en],
  ['Filipino', fil],
])('%s messages have blanks to fill in and no missing values', (_, t) => {
  for (const ask of asksFor({
    ...example,
    tried: { pay: 62_000, days: 10 },
    triedIsBetter: true,
  })) {
    const text = writeMessage(ask, example, t)
    expect(hasBlanks(text)).toBe(true)
    expect(text).not.toMatch(/undefined|null|NaN/)
  }
  expect(writeMessage('allowance', null, t)).not.toContain('₱')
})
