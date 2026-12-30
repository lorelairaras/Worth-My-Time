import type { Estimate } from '../engine/estimate'
import { fieldNames, fieldOf, kinds, modes, sideName, sides, type Side } from '../form/fields'
import { isUsed, type Form } from '../form/validate'
import { hours, peso, plural } from './format'
import { losesMoney } from './words'

type Line = [label: string, value: (job: Estimate) => string, total?: 'total']
const money =
  (pick: (job: Estimate) => number) =>
  (job: Estimate): string =>
    peso(pick(job), 2)

const groups: [string, Line[]][] = [
  [
    'A regular month',
    [
      ['Basic pay', money((j) => j.basic)],
      ['SSS', money((j) => -j.sss)],
      ['PhilHealth', money((j) => -j.philHealth)],
      ['Pag-IBIG', money((j) => -j.pagIbig)],
      ['Income tax', money((j) => -j.regularTaxYear / 12)],
      ['Take-home pay', money((j) => j.regularNetYear / 12), 'total'],
      ['Fare or fuel', money((j) => -j.fareMonth)],
      ['Extra food', money((j) => -j.mealsMonth)],
      ['Other work costs', money((j) => -j.otherMonth)],
      ['Left after costs', money((j) => j.regularCashYear / 12), 'total'],
    ],
  ],
  [
    'The whole year',
    [
      ['Twelve regular months', money((j) => j.regularCashYear)],
      ['13th month pay', money((j) => j.thirteenth)],
      ['Other bonuses', money((j) => j.otherBonus)],
      ['Extra tax on bonuses above ₱90,000', money((j) => -j.bonusTax)],
      ['Left for the year', money((j) => j.cashYear), 'total'],
      ['HMO value, not cash', money((j) => j.hmo)],
    ],
  ],
  [
    'Time each month',
    [
      ['Work', (j) => hours(j.workTime)],
      ['Travel', (j) => hours(j.commuteTime)],
      ['Total', (j) => hours(j.totalTime), 'total'],
      ['Earned per hour', (j) => (losesMoney(j) ? 'At a loss' : peso(j.hourly, 2)), 'total'],
    ],
  ],
]

export function Breakdown({ a, b, form }: Record<Side, Estimate> & { form: Form }) {
  const jobs = { a, b }
  return (
    <section className="breakdown" aria-labelledby="breakdown-title">
      <h2 id="breakdown-title">Every number behind it</h2>
      <table>
        <thead>
          <tr>
            <td />
            {sides.map((s) => (
              <th scope="col" className={`side-${s}`} key={s}>
                {sideName[s]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="print-only">
          <tr>
            <th className="group" colSpan={3} scope="rowgroup">
              What was entered
            </th>
          </tr>
          <tr>
            <th scope="row">Kind of work</th>
            {sides.map((s) => (
              <td key={s}>{kinds[form[s].kind]}</td>
            ))}
          </tr>
          <tr>
            <th scope="row">Onsite days each month</th>
            {sides.map((s) => (
              <td key={s}>{plural(jobs[s].officeDays, 'day')}</td>
            ))}
          </tr>
          <tr>
            <th scope="row">Where you work</th>
            {sides.map((s) => (
              <td key={s}>{modes[form[s].mode]}</td>
            ))}
          </tr>
          {fieldNames.map((name) => {
            if (name === 'office') return null
            const { label, rule, unit } = fieldOf(name)
            return (
              <tr key={name}>
                <th scope="row">{label}</th>
                {sides.map((s) => (
                  <td key={s}>
                    {isUsed(name, form[s].mode)
                      ? `${rule === 'money' ? '₱' : ''}${form[s][name]}${unit ? ` ${unit}` : ''}`
                      : 'Not used'}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
        {groups.map(([title, lines]) => (
          <tbody key={title}>
            <tr>
              <th className="group" colSpan={3} scope="rowgroup">
                {title}
              </th>
            </tr>
            {lines.map(([label, value, total]) => (
              <tr key={label} className={total}>
                <th scope="row">{label}</th>
                {sides.map((s) => (
                  <td key={s}>{value(jobs[s])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </section>
  )
}
