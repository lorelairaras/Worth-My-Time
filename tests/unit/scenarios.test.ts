import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { estimate } from '../../src/engine/estimate'
import { matchingSalary, mostOnsiteDays } from '../../src/engine/solve'
import { example } from '../../src/form/example'
import { readOffer, type OfferForm } from '../../src/form/validate'
import { peso, pesos } from '../../src/text/format'
import { monthlyCash } from '../../src/ui/words'

/** The scenarios in README.md, as someone would type them. The first is the app's own example. */
const plain: OfferForm = { ...example.a, hmo: '0', other: '0' }
const scenarios: Record<string, [OfferForm, OfferForm]> = {
  'Higher pay, but a daily trip': [example.a, example.b],
  'Lower pay, but no trip': [
    { ...plain, mode: 'onsite', salary: '45,000', minutes: '150', fare: '180', meals: '150' },
    { ...plain, mode: 'remote', salary: '40,000', other: '1,500' },
  ],
  'From employee to freelance': [
    { ...plain, mode: 'hybrid', onsiteDays: '8', salary: '50,000', minutes: '120' },
    { ...plain, kind: 'freelance', mode: 'remote', income: '60,000', other: '3,000' },
  ],
}

const readme = readFileSync('README.md', 'utf8')
/** The part of the README under one scenario's heading. */
const section = (name: string) => readme.split(`### ${name}\n`)[1]?.split(/\n##/)[0] ?? ''
const work = (form: OfferForm) => {
  const { offer, problems } = readOffer('a', form)
  expect(problems).toEqual([])
  return { offer, job: estimate(offer) }
}

test.each(Object.entries(scenarios))('README figures are current: %s', (name, [a, b]) => {
  const text = section(name)
  const [now, next] = [work(a), work(b)]
  /** One job's cell in the row with this label. */
  const cell = (label: string, job: number) => {
    const line = text.split('\n').find((row) => row.includes(label)) ?? ''
    return line.split('|')[job + 2]?.replaceAll('*', '').trim()
  }
  for (const [i, { job, offer }] of [now, next].entries()) {
    expect(cell('a month', i)).toBe(pesos(offer.salary))
    expect(cell('Left each month', i)).toBe(peso(monthlyCash(job)))
    expect(cell('Earned per hour', i)).toBe(peso(job.hourly, 2))
  }
  // The sentence under the table gives the difference in what is left each month.
  if (name !== 'From employee to freelance')
    expect(text).toContain(`${peso(monthlyCash(next.job) - monthlyCash(now.job))} more each month`)
})

test('README suggestions are current', () => {
  const [a, b] = scenarios['Higher pay, but a daily trip'] ?? []
  const [c, d] = scenarios['From employee to freelance'] ?? []
  if (!a || !b || !c || !d) throw new Error('A scenario is missing')
  const daily = section('Higher pay, but a daily trip')
  expect(daily).toContain(`${pesos(matchingSalary(work(a).job, work(b).offer) ?? 0)} a month`)
  expect(daily).toContain(`${mostOnsiteDays(work(a).job, work(b).offer)} onsite days`)
  expect(daily).toContain(`${peso(work(a).job.hourly - work(b).job.hourly, 2)} less per hour`)
  expect(section('From employee to freelance')).toContain(
    `Below ${pesos(matchingSalary(work(c).job, work(d).offer) ?? 0)} a month`
  )
})
