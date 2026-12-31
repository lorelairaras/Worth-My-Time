import type { ReactNode } from 'react'
import { sides, type Side } from '../../form/fields'
import { useText } from '../../text'

interface RowProps {
  id: string
  label: ReactNode
  hint?: string
  cell: (side: Side) => ReactNode
}

/** One question, with an answer for each job. */
export function Row({ id, label, hint, cell }: RowProps) {
  const t = useText()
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
        <div className={`cell cell-${side}`} data-job={t.sides[side]} key={side}>
          {cell(side)}
        </div>
      ))}
    </div>
  )
}
