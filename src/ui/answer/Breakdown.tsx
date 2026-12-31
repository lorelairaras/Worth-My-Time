import type { Estimate } from '../../engine/estimate'
import {
  fieldNames,
  fieldOf,
  moreFields,
  ownFits,
  sides,
  type FieldName,
  type Side,
} from '../../form/fields'
import { isUsed, ownField, toNumber, type Form } from '../../form/validate'
import { useText, type Text } from '../../text'
import { CompareTable, type CompareRow } from '../components/CompareTable'
import { peso } from '../../text/format'
import { hours, losesMoney } from '../words'

type RowName = keyof Text['breakdown']['rows']
interface Line {
  name: RowName
  value: (job: Estimate) => number
  total?: boolean
  /** Left out when it is zero for both jobs. */
  optional?: boolean
}

// Money taken away is negative. All values here are centavos.
const month: Line[] = [
  { name: 'basic', value: (j) => j.basic },
  { name: 'nightPay', value: (j) => j.nightPay, optional: true },
  { name: 'allowances', value: (j) => j.allowances, optional: true },
  { name: 'sss', value: (j) => -j.sss, optional: true },
  { name: 'gsis', value: (j) => -j.gsis, optional: true },
  { name: 'philHealth', value: (j) => -j.philHealth },
  { name: 'pagIbig', value: (j) => -j.pagIbig },
  { name: 'tax', value: (j) => -j.regularTaxYear / 12 },
  { name: 'takeHome', value: (j) => j.regularNetYear / 12, total: true },
  { name: 'fare', value: (j) => -j.fareMonth },
  { name: 'meals', value: (j) => -j.mealsMonth },
  { name: 'other', value: (j) => -j.otherMonth },
  { name: 'taxFree', value: (j) => j.taxFreeMonth, optional: true },
  { name: 'left', value: (j) => j.regularCashYear / 12, total: true },
]
const year: Line[] = [
  { name: 'twelve', value: (j) => j.regularCashYear },
  { name: 'thirteenth', value: (j) => j.thirteenth },
  { name: 'governmentBonus', value: (j) => j.governmentBonus, optional: true },
  { name: 'bonuses', value: (j) => j.otherBonus },
  { name: 'bonusTax', value: (j) => -j.bonusTax },
  { name: 'leftYear', value: (j) => j.cashYear, total: true },
  { name: 'hmo', value: (j) => j.hmo },
  { name: 'perks', value: (j) => j.perks, optional: true },
  { name: 'signing', value: (j) => j.signing, optional: true },
]

export function Breakdown({ jobs, form }: { jobs: Record<Side, Estimate>; form: Form }) {
  const t = useText()
  const say = t.breakdown
  const money = (lines: Line[]): CompareRow[] =>
    lines
      .filter(({ optional, value }) => !optional || sides.some((s) => value(jobs[s]) !== 0))
      .map(({ name, value, total }) => ({
        label: say.rows[name],
        value: (s) => peso(value(jobs[s]), 2),
        total,
      }))
  const time: CompareRow[] = [
    { label: say.rows.work, value: (s) => hours(jobs[s].workTime, t) },
    { label: say.rows.travel, value: (s) => hours(jobs[s].travelTime, t) },
    { label: say.rows.total, value: (s) => hours(jobs[s].totalTime, t), total: true },
    {
      label: say.rows.hourly,
      value: (s) => (losesMoney(jobs[s]) ? t.answer.atALoss : peso(jobs[s].hourly, 2)),
      total: true,
    },
  ]

  const typed = (name: FieldName, side: Side) => {
    if (!isUsed(name, form[side])) return say.notUsed
    const { rule, unit } = fieldOf(name)
    const text = form[side][name]
    return rule === 'money' ? `₱${text}` : unit ? `${text} ${t.units[unit]}` : text
  }
  const isMore = (name: FieldName) => (moreFields as readonly string[]).includes(name)
  const entered: CompareRow[] = [
    { label: t.kind.label, value: (s) => t.kind.names[form[s].kind] },
    { label: t.mode.label, value: (s) => t.mode.names[form[s].mode] },
    ...fieldNames
      .filter((name) =>
        sides.some((s) => isUsed(name, form[s]) && !(isMore(name) && toNumber(form[s][name]) === 0))
      )
      .map((name) => ({
        label: t.fields[name].label,
        value: (s: Side) => typed(name, s),
      })),
    ...form.own.map((item, i) => ({
      id: ownField(item.id),
      label: `${item.name.trim() || t.own.unnamed(i + 1)} (${t.own.types[item.type]})`,
      value: (s: Side) => (ownFits(item.type, form[s].kind) ? `₱${item[s]}` : say.notUsed),
    })),
  ]

  return (
    <section className="breakdown" aria-labelledby="breakdown-title">
      <h2 id="breakdown-title">{say.title}</h2>
      <div className="ledger">
        <div>
          <CompareTable className="ledger-table print-only" title={say.entered} rows={entered} />
          <CompareTable className="ledger-table" title={say.month} rows={money(month)} />
        </div>
        <div>
          <CompareTable className="ledger-table" title={say.year} rows={money(year)} />
          <CompareTable className="ledger-table" title={say.time} rows={time} />
        </div>
      </div>
    </section>
  )
}
