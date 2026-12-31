import { useId } from 'react'
import { sides, type Side } from '../../form/fields'
import { useText } from '../../text'

export interface CompareRow {
  /** Needed only when two rows could share a label. */
  id?: string
  label: string
  value: (side: Side) => string
  /** A total stands out from the rows that lead to it. */
  total?: boolean
}

interface Props {
  /** Shown above the table. */
  title?: string
  /** Read aloud instead, for a table with no title. */
  name?: string
  rows: CompareRow[]
  className: string
}

/**
 * One row for each thing, with a column for each job. Tiny screens stack each label above its
 * two values, and the roles keep it a table for screen readers when that happens.
 */
export function CompareTable({ title, name, rows, className }: Props) {
  const t = useText()
  const titleId = useId()
  return (
    <div className={className}>
      {title && <h3 id={titleId}>{title}</h3>}
      <table role="table" aria-label={name} aria-labelledby={title && titleId} className="compare">
        <thead role="rowgroup">
          <tr role="row">
            <td role="cell" />
            {sides.map((side) => (
              <th scope="col" role="columnheader" className={`name-${side}`} key={side}>
                {t.sides[side]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map(({ id, label, value, total }) => (
            <tr role="row" className={total ? 'total' : undefined} key={id ?? label}>
              <th scope="row" role="rowheader">
                {label}
              </th>
              {sides.map((side) => (
                <td role="cell" data-job={t.sides[side]} key={side}>
                  {value(side)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
