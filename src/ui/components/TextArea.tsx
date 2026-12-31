import type { ComponentProps } from 'react'

interface Props extends Omit<ComponentProps<'textarea'>, 'value' | 'onChange'> {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}

/** A large box for a message, with its label above. */
export function TextArea({ id, label, onChange, ...rest }: Props) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <textarea {...rest} id={id} className="textarea" onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}
