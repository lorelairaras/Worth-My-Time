interface Props<Value extends string> {
  name: string
  options: readonly { value: Value; label: string; lang?: string }[]
  value: Value
  onChange: (value: Value) => void
  /** Give one of these, so screen readers can say what the choice is about. */
  label?: string
  labelledBy?: string
}

/** Pick one from a few short options that are always in view. */
export function Choice<Value extends string>(p: Props<Value>) {
  return (
    <div className="choice" role="radiogroup" aria-label={p.label} aria-labelledby={p.labelledBy}>
      {p.options.map(({ value, label, lang }) => (
        <label key={value}>
          <input
            type="radio"
            name={p.name}
            value={value}
            checked={p.value === value}
            onChange={() => p.onChange(value)}
          />
          <span lang={lang}>{label}</span>
        </label>
      ))}
    </div>
  )
}
