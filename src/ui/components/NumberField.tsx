import { longestNumber } from '../../form/fields'
interface Props {
  id: string
  value: string
  labelledBy: string
  hintId?: string
  /** Shown before the number, such as the peso sign. */
  sign?: string
  /** Shown after the number, such as "days". */
  unit?: string
  /** The sign or unit in full, for screen readers. */
  spokenUnit: string
  wholeNumber: boolean
  error?: string
  onChange: (value: string) => void
  onLeave: () => void
}

/** A box for one number, with its unit and its error message. */
export function NumberField(p: Props) {
  const errorId = `${p.id}-error`
  const unitId = `${p.id}-unit`
  return (
    <>
      <span className={p.error ? 'box box-wrong' : 'box'}>
        {p.sign && <span aria-hidden="true">{p.sign}</span>}
        <input
          id={p.id}
          value={p.value}
          inputMode={p.wholeNumber ? 'numeric' : 'decimal'}
          autoComplete="off"
          maxLength={longestNumber}
          aria-labelledby={p.labelledBy}
          aria-describedby={[unitId, p.hintId, p.error && errorId].filter(Boolean).join(' ')}
          aria-invalid={p.error ? true : undefined}
          onChange={(e) => p.onChange(e.target.value)}
          onBlur={p.onLeave}
        />
        {p.unit && (
          <span className="unit" aria-hidden="true">
            {p.unit}
          </span>
        )}
        <span className="sr" id={unitId}>
          {p.spokenUnit}
        </span>
      </span>
      {p.error && (
        <span className="error" id={errorId}>
          {p.error}
        </span>
      )}
    </>
  )
}
