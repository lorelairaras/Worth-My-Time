import { useRef } from 'react'
import { fieldId, ownFits, ownLimit, ownTypes } from '../../form/fields'
import { ownField, tidy, type Form, type OwnItem, type Problem } from '../../form/validate'
import { useText } from '../../text'
import { Button } from '../components/Button'
import { NumberField } from '../components/NumberField'
import { Row } from '../components/Row'
import { Select } from '../components/Select'
import { TextField } from '../components/TextField'

interface Props {
  form: Form
  problems: Problem[]
  touched: ReadonlySet<string>
  onChange: (own: OwnItem[]) => void
  onLeave: (id: string) => void
}

/** Benefits and costs that people name themselves, because no list covers every job. */
export function OwnItems({ form, problems, touched, onChange, onLeave }: Props) {
  const t = useText()
  const { own } = form
  const addButton = useRef<HTMLButtonElement>(null)
  // The name box of a new item takes the cursor, so typing can start at once.
  const focusNext = useRef<number | null>(null)
  const isFull = own.length >= ownLimit.items

  const change = (id: number, part: Partial<OwnItem>) =>
    onChange(own.map((item) => (item.id === id ? { ...item, ...part } : item)))
  const add = () => {
    const id = Math.max(0, ...own.map((item) => item.id)) + 1
    focusNext.current = id
    // Starts as "not cash", which leaves the answer alone until someone says otherwise.
    onChange([...own, { id, name: '', type: 'perk', a: '0', b: '0' }])
  }

  return (
    <div className="own" role="group" aria-labelledby="own-title" aria-describedby="own-hint">
      <h2 className="group-title" id="own-title">
        {t.own.title}
      </h2>
      <p className="hint" id="own-hint">
        {t.own.hint}
      </p>
      {own.map((item, i) => {
        const field = ownField(item.id)
        const name = item.name.trim() || t.own.unnamed(i + 1)
        return (
          <div
            className="own-item"
            role="group"
            aria-label={name}
            key={item.id}
            ref={(box) => {
              if (focusNext.current !== item.id || !box) return
              focusNext.current = null
              box.querySelector('input')?.focus()
            }}
          >
            <div className="own-head">
              <TextField
                id={`${field}-name`}
                label={t.own.name}
                value={item.name}
                maxLength={ownLimit.nameLength}
                onChange={(value) => change(item.id, { name: value })}
              />
              <div>
                <label htmlFor={`${field}-type`}>{t.own.type}</label>
                <Select
                  id={`${field}-type`}
                  options={ownTypes.map((value) => ({ value, label: t.own.types[value] }))}
                  value={item.type}
                  onChange={(type) => change(item.id, { type })}
                />
              </div>
              <Button
                look="link"
                aria-label={t.own.removeNamed(name)}
                onClick={() => {
                  onChange(own.filter(({ id }) => id !== item.id))
                  addButton.current?.focus()
                }}
              >
                {t.own.remove}
              </Button>
            </div>
            <Row
              id={field}
              label={name}
              cell={(side) => {
                const id = fieldId(side, field)
                if (!ownFits(item.type, form[side].kind))
                  return <span className="none">{t.own.doesNotFit}</span>
                const problem = problems.find((p) => p.side === side && p.field === field)
                return (
                  <NumberField
                    id={id}
                    value={item[side]}
                    labelledBy={`side-${side} label-${field}`}
                    sign="₱"
                    spokenUnit={t.unitsInFull.money}
                    wholeNumber={false}
                    error={touched.has(id) ? problem?.message : undefined}
                    onChange={(value) => change(item.id, { [side]: value })}
                    onLeave={() => {
                      change(item.id, { [side]: tidy(item[side]) })
                      onLeave(id)
                    }}
                  />
                )
              }}
            />
          </div>
        )
      })}
      {/* Stays usable when full, so the cursor is never lost on a button that turns off. */}
      <Button ref={addButton} aria-disabled={isFull} onClick={() => !isFull && add()}>
        {t.own.add}
      </Button>
      <p className="hint" role="status">
        {isFull && t.own.full(ownLimit.items)}
      </p>
    </div>
  )
}
