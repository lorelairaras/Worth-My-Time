import type { ReactNode } from 'react'
import type { Mode } from '../engine/estimate'
import {
  fieldId,
  fieldOf,
  isCovered,
  kinds,
  modes,
  sideName,
  sides,
  type FieldName,
  type Kind,
  type Side,
} from '../form/fields'
import { isUsed, tidy, toNumber, type Form, type OfferForm, type Problem } from '../form/validate'
import { peso } from './format'

interface Props {
  form: Form
  problems: Problem[]
  touched: ReadonlySet<string>
  onChange: (side: Side, part: Partial<OfferForm>) => void
  onLeave: (id: string) => void
}

function Row({
  id,
  label,
  hint,
  cell,
}: {
  id: string
  label: string
  hint?: string
  cell: (side: Side) => ReactNode
}) {
  return (
    <div className="row">
      <div className="row-label">
        <span id={`label-${id}`}>{label}</span>
        {hint && (
          <span className="hint" id={`hint-${id}`}>
            {hint}
          </span>
        )}
      </div>
      {sides.map((side) => (
        <div className="cell" key={side}>
          {cell(side)}
        </div>
      ))}
    </div>
  )
}

/** Both offers in one sheet: each row names a thing once and takes a value for each job. */
export function OfferSheet({ form, problems, touched, onChange, onLeave }: Props) {
  const names = (side: Side, id: string) => `side-${side} label-${id}`

  const input = (side: Side, name: FieldName) => {
    const { hint, unit, rule } = fieldOf(name)
    const id = fieldId(side, name)
    const problem = problems.find((p) => p.side === side && p.field === name)
    const message = touched.has(id) ? problem?.message : undefined
    const describedBy = [
      (unit || rule === 'money') && `${id}-unit`,
      hint && `hint-${name}`,
      message && `${id}-error`,
    ]
      .filter(Boolean)
      .join(' ')
    return (
      <>
        <span className={`box ${message ? 'box-wrong' : ''}`}>
          {rule === 'money' && <span aria-hidden="true">₱</span>}
          <input
            id={id}
            value={form[side][name]}
            inputMode={rule === 'whole' ? 'numeric' : 'decimal'}
            autoComplete="off"
            maxLength={14}
            aria-labelledby={names(side, name)}
            aria-describedby={describedBy || undefined}
            aria-invalid={message ? true : undefined}
            onChange={(e) => onChange(side, { [name]: e.target.value })}
            onBlur={(e) => {
              onChange(side, { [name]: tidy(e.target.value) })
              onLeave(id)
            }}
          />
          {unit && (
            <span className="unit" aria-hidden="true">
              {unit}
            </span>
          )}
          <span className="sr" id={`${id}-unit`}>
            {rule === 'money' ? 'pesos' : unit === 'min' ? 'minutes' : unit}
          </span>
        </span>
        {message && (
          <span className="error" id={`${id}-error`}>
            {message}
          </span>
        )}
      </>
    )
  }

  const row = (name: FieldName, instead?: (side: Side) => string) => {
    if (!sides.some((side) => isUsed(name, form[side].mode))) return null
    const { label, hint } = fieldOf(name)
    return (
      <Row
        id={name}
        label={label}
        hint={hint}
        cell={(side) =>
          isUsed(name, form[side].mode) ? (
            input(side, name)
          ) : (
            <span className="none">{instead?.(side) ?? 'None'}</span>
          )
        }
      />
    )
  }

  return (
    <form className="sheet" noValidate onSubmit={(e) => e.preventDefault()}>
      <div className="row sheet-head">
        <span className="row-label" />
        {sides.map((side) => (
          <h2 className={`cell side-${side}`} id={`side-${side}`} key={side}>
            {sideName[side]}
          </h2>
        ))}
      </div>
      <Row
        id="kind"
        label="Kind of work"
        hint="Private and minimum wage mean fixed monthly pay from a company."
        cell={(side) => (
          <select
            id={fieldId(side, 'kind')}
            value={form[side].kind}
            aria-labelledby={names(side, 'kind')}
            aria-describedby="hint-kind"
            onChange={(e) => onChange(side, { kind: e.target.value as Kind })}
          >
            {Object.entries(kinds).map(([kind, label]) => (
              <option value={kind} key={kind}>
                {label}
              </option>
            ))}
          </select>
        )}
      />
      {row('salary')}
      <Row
        id="mode"
        label="Where you work"
        cell={(side) => (
          <div className="modes" role="radiogroup" aria-labelledby={names(side, 'mode')}>
            {(Object.entries(modes) as [Mode, string][]).map(([mode, label]) => (
              <label key={mode}>
                <input
                  type="radio"
                  name={`mode-${side}`}
                  value={mode}
                  checked={form[side].mode === mode}
                  onChange={() => onChange(side, { mode })}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        )}
      />
      {row('days')}
      {row('office', (side) => (form[side].mode === 'onsite' ? 'Every workday' : 'None'))}
      {row('hours')}
      {row('minutes')}
      {row('fare')}
      {row('meals')}
      {row('other')}
      <Row
        id="thirteenth"
        label="13th month pay"
        cell={(side) => {
          if (!isCovered(form[side].kind)) return <span className="none">Not covered</span>
          const salary = toNumber(form[side].salary)
          return (
            <span className="none">{Number.isNaN(salary) ? 'Needs pay' : peso(salary * 100)}</span>
          )
        }}
      />
      {row('bonus')}
      {row('hmo')}
    </form>
  )
}
