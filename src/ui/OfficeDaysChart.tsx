import type { OfficeDayPoint } from '../engine/solve'
import { peso, plural } from './format'

interface Props {
  points: OfficeDayPoint[]
  reference: number
  selected: number
  onSelect: (days: number) => void
}

/** Hourly pay for each number of onsite days. Bars line up with the slider below. */
export function OfficeDaysChart({ points, reference, selected, onSelect }: Props) {
  const values = [...points.map((p) => p.hourly), reference, 0]
  const top = Math.max(...values)
  const bottom = Math.min(...values)
  const share = (n: number) => (n / (top - bottom || 1)) * 100
  const zero = share(-bottom)
  const first = points[0]?.hourly ?? 0
  const last = points.at(-1)?.hourly ?? 0
  const trend = last < first ? 'falls' : last > first ? 'rises' : 'stays the same,'
  const passing = points.filter((p) => p.keepsUp).length
  return (
    <figure className="chart">
      <figcaption>
        Earned per hour by onsite days. Solid bars match or beat your current job.
      </figcaption>
      <div
        className="plot"
        role="img"
        aria-label={`Hourly pay ${trend} from ${peso(first, 2)} with no onsite days to ${peso(last, 2)} with every day onsite. ${plural(passing, 'choice')} of ${points.length} match or beat ${peso(reference, 2)}.`}
      >
        {points.map(({ days, hourly, keepsUp }) => (
          <div
            key={days}
            className="slot"
            style={{
              left: `calc(var(--thumb) / 2 + (100% - var(--thumb)) * ${days / (points.length - 1)})`,
            }}
            title={`${plural(days, 'onsite day')}: ${peso(hourly, 2)} per hour`}
            onClick={() => onSelect(days)}
          >
            <div
              className={`bar ${keepsUp ? 'bar-keeps' : ''} ${days === selected ? 'bar-selected' : ''}`}
              style={{
                bottom: `${hourly < 0 ? zero - share(-hourly) : zero}%`,
                height: `${share(Math.abs(hourly))}%`,
              }}
            />
          </div>
        ))}
        <div className="reference" style={{ bottom: `${zero + share(reference)}%` }}>
          <span>Current job {peso(reference, 2)}</span>
        </div>
      </div>
    </figure>
  )
}
