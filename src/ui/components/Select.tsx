import type { ComponentProps } from 'react'

interface Props<Value extends string> extends Omit<ComponentProps<'select'>, 'value' | 'onChange'> {
  options: readonly { value: Value; label: string }[]
  value: Value
  onChange: (value: Value) => void
}

/** Pick one from a longer list. */
export function Select<Value extends string>({ options, value, onChange, ...rest }: Props<Value>) {
  return (
    <select
      {...rest}
      className="select"
      value={value}
      onChange={(e) => {
        const found = options.find((option) => option.value === e.target.value)
        if (found) onChange(found.value)
      }}
    >
      {options.map((option) => (
        <option value={option.value} key={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
