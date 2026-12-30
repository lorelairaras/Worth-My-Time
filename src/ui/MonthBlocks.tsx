import type { Side } from '../form/fields'
import { plural } from './format'

interface Props {
  side: Side
  days: number
  workHours: number
  officeDays: number
  travelHours: number
  /** Columns to leave room for, the same for both jobs so their blocks match in size. */
  widest: number
}

const column = 18
const hour = 9
const space = 2
/** Extra room under travel, so it stands apart without relying on colour. */
const seam = 5

/** Heights of stacked blocks for a number of hours. The last one may be part of an hour. */
const blocks = (total: number) =>
  Array.from({ length: Math.ceil(total) }, (_, i) => Math.min(1, total - i))

/** A column for each workday and a block for each hour, with travel stacked on work. */
export function MonthBlocks(p: Props) {
  const travels = p.officeDays > 0 ? p.travelHours : 0
  const height = (p.workHours + travels) * hour + (travels ? seam : 0)
  const work = blocks(p.workHours)
  const travel = blocks(travels)
  const block = (day: number, from: number, size: number, className: string) => (
    <rect
      key={`${className}${from}`}
      className={className}
      x={day * column}
      y={height - (from + size) * hour + space / 2 - (className === 'travel' ? seam : 0)}
      width={column - space}
      height={Math.max(0.5, size * hour - space)}
    />
  )
  return (
    <svg
      className="blocks"
      viewBox={`0 0 ${p.widest * column - space} ${height}`}
      role="img"
      aria-label={
        `${plural(p.days, 'workday')} of ${plural(p.workHours, 'hour')}` +
        (travels
          ? `, with ${plural(p.travelHours, 'hour')} of travel on ${plural(p.officeDays, 'day')}`
          : ', with no travel')
      }
    >
      {Array.from({ length: p.days }, (_, day) => (
        <g key={day}>
          {work.map((size, i) => block(day, i, size, `work-${p.side}`))}
          {day < p.officeDays &&
            travel.map((size, i) => block(day, p.workHours + i, size, 'travel'))}
        </g>
      ))}
    </svg>
  )
}
