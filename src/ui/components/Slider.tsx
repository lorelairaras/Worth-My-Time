import type { Ref } from 'react'

interface Props {
  label: string
  /** The value in words, shown beside the label. */
  shown: string
  /** What screen readers say when the slider moves. */
  spoken: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  ref?: Ref<HTMLInputElement>
}

export function Slider({ label, shown, spoken, onChange, ...input }: Props) {
  return (
    <label className="slider">
      <span>
        {label} <b>{shown}</b>
      </span>
      <input
        {...input}
        type="range"
        aria-valuetext={spoken}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}
