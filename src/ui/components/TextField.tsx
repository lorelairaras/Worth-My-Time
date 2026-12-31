interface Props {
  id: string
  label: string
  value: string
  maxLength: number
  onChange: (value: string) => void
}

/** A box for a few words, with its label above. */
export function TextField({ id, label, value, maxLength, onChange }: Props) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <span className="box">
        <input
          id={id}
          value={value}
          maxLength={maxLength}
          autoComplete="off"
          onChange={(e) => onChange(e.target.value)}
        />
      </span>
    </div>
  )
}
