import type { ReactNode } from 'react'
import { estimate } from '../../engine/estimate'
import {
  fieldId,
  fieldOf,
  kinds,
  modes,
  moreFields,
  sides,
  type FieldName,
  type Side,
} from '../../form/fields'
import {
  isUsed,
  readOffer,
  tidy,
  type Form,
  type OfferForm,
  type OwnItem,
  type Problem,
} from '../../form/validate'
import { useText } from '../../text'
import { Choice } from '../components/Choice'
import { NumberField } from '../components/NumberField'
import { Row } from '../components/Row'
import { Select } from '../components/Select'
import { peso } from '../../text/format'
import { OwnItems } from './OwnItems'

interface Props {
  form: Form
  problems: Problem[]
  /** Boxes the user has been in. Errors wait until then. */
  touched: ReadonlySet<string>
  onChange: (side: Side, part: Partial<OfferForm>) => void
  onOwnChange: (own: OwnItem[]) => void
  onLeave: (id: string) => void
}

interface GroupProps {
  id: string
  title: string
  /** Rounds off the bottom of the two coloured columns. */
  last?: boolean
  children: ReactNode
}

/** Questions that belong together, under a heading that screen readers can jump to. */
function Group({ id, title, last, children }: GroupProps) {
  return (
    <div
      className={last ? 'group group-end' : 'group'}
      role="group"
      aria-labelledby={`group-${id}`}
    >
      <div className="row group-row">
        <h2 className="group-title" id={`group-${id}`}>
          {title}
        </h2>
        {sides.map((side) => (
          <div className={`cell cell-${side}`} key={side} />
        ))}
      </div>
      {children}
    </div>
  )
}

/** The form: every question once, with both jobs side by side. */
export function OfferSheet({ form, problems, touched, onChange, onOwnChange, onLeave }: Props) {
  const t = useText()
  const names = (side: Side, id: string) => `side-${side} label-${id}`

  const field = (side: Side, name: FieldName) => {
    const { rule, unit } = fieldOf(name)
    const id = fieldId(side, name)
    const problem = problems.find((p) => p.side === side && p.field === name)
    return (
      <NumberField
        id={id}
        value={form[side][name]}
        labelledBy={names(side, name)}
        hintId={t.fields[name].hint && `hint-${name}`}
        sign={rule === 'money' ? '₱' : undefined}
        unit={unit && t.units[unit]}
        spokenUnit={t.unitsInFull[unit ?? 'money']}
        wholeNumber={rule === 'whole'}
        error={touched.has(id) ? problem?.message : undefined}
        onChange={(value) => onChange(side, { [name]: value })}
        onLeave={() => {
          onChange(side, { [name]: tidy(form[side][name]) })
          onLeave(id)
        }}
      />
    )
  }

  /** A row for a field, left out when neither job uses it. */
  const row = (name: FieldName, instead?: (side: Side) => string) =>
    sides.some((side) => isUsed(name, form[side])) && (
      <Row
        key={name}
        id={name}
        {...t.fields[name]}
        cell={(side) =>
          isUsed(name, form[side]) ? (
            field(side, name)
          ) : (
            <span className="none">{instead?.(side) ?? t.none}</span>
          )
        }
      />
    )

  /** 13th month pay follows from the pay, so it is shown and not asked. */
  const thirteenth = (side: Side) => {
    const { offer, problems } = readOffer(side, form[side])
    if (form[side].kind === 'freelance') return t.none
    // Only a daily rate needs the workdays to become monthly pay.
    const needed = form[side].kind === 'daily' ? ['rate', 'days'] : ['salary']
    if (problems.some((p) => needed.includes(p.field))) return t.thirteenth.needsPay
    const job = estimate({ ...offer, extra: 0, night: 0, leave: 0, hours: 8 })
    return form[side].kind === 'government'
      ? t.thirteenth.government(peso(job.governmentBonus))
      : peso(job.thirteenth)
  }

  return (
    <div className="sheet-area">
      <form className="sheet" noValidate onSubmit={(e) => e.preventDefault()}>
        <div className="row sheet-head">
          <span className="row-label" />
          {sides.map((side) => (
            <div className={`job job-${side}`} id={`side-${side}`} key={side}>
              {t.sides[side]}
            </div>
          ))}
        </div>

        <Group id="pay" title={t.groups.pay}>
          <Row
            id="kind"
            label={t.kind.label}
            hint={[...new Set(sides.map((side) => t.kind.hints[form[side].kind]))].join(' ')}
            cell={(side) => (
              <Select
                id={fieldId(side, 'kind')}
                options={kinds.map((value) => ({ value, label: t.kind.names[value] }))}
                value={form[side].kind}
                aria-labelledby={names(side, 'kind')}
                aria-describedby="hint-kind"
                onChange={(kind) => {
                  onChange(side, { kind })
                  // The old pay may be too high for minimum wage, so say so at once.
                  if (kind === 'minimum') onLeave(fieldId(side, 'salary'))
                }}
              />
            )}
          />
          {row('salary')}
          {row('rate')}
          {row('income')}
        </Group>

        <Group id="time" title={t.groups.time}>
          <Row
            id="mode"
            label={t.mode.label}
            cell={(side) => (
              <Choice
                name={`mode-${side}`}
                options={modes.map((value) => ({ value, label: t.mode.names[value] }))}
                value={form[side].mode}
                labelledBy={names(side, 'mode')}
                onChange={(mode) => onChange(side, { mode })}
              />
            )}
          />
          {row('days')}
          {row('onsiteDays', (side) => (form[side].mode === 'onsite' ? t.mode.everyDay : t.none))}
          {row('hours')}
          {row('minutes')}
        </Group>

        <Group id="costs" title={t.groups.costs}>
          {row('fare')}
          {row('meals')}
          {row('other')}
        </Group>

        <Group id="extras" title={t.groups.extras} last>
          <Row
            id="thirteenth"
            label={t.thirteenth.label}
            cell={(side) => <span className="none">{thirteenth(side)}</span>}
          />
          {row('bonus')}
          {row('hmo')}
        </Group>

        {moreFields.some((name) => sides.some((side) => isUsed(name, form[side]))) && (
          <details className="more">
            <summary>
              <span className="more-title">{t.groups.more}</span>
              <span className="hint">{t.groups.moreHint}</span>
            </summary>
            {moreFields.map((name) => row(name))}
          </details>
        )}

        <OwnItems
          form={form}
          problems={problems}
          touched={touched}
          onChange={onOwnChange}
          onLeave={onLeave}
        />
      </form>
    </div>
  )
}
