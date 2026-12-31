import type { OnsiteDayPoint } from '../../engine/solve'
import { useText } from '../../text'
import { count, peso } from '../../text/format'

interface Props {
  points: OnsiteDayPoint[]
  reference: number
  selected: number
  onSelect: (days: number) => void
}

/** Hourly pay for each number of onsite days. Bars line up with the slider below. */
export function OnsiteDaysChart({ points, reference, selected, onSelect }: Props) {
  const t = useText()
  const values = [...points.map((p) => p.hourly), reference, 0]
  const top = Math.max(...values)
  const bottom = Math.min(...values)
  const share = (n: number) => (n / (top - bottom || 1)) * 100
  const zero = share(-bottom)
  const first = points[0]?.hourly ?? 0
  const last = points.at(-1)?.hourly ?? 0
  const trend = last < first ? 'falls' : last > first ? 'rises' : 'same'
  const passing = points.filter((p) => p.keepsUp).length
  return (
    <figure className="chart">
      <figcaption>{t.terms.chart}</figcaption>
      <div
        className="plot"
        role="img"
        aria-label={t.terms.chartLabel(
          trend,
          peso(first, 2),
          peso(last, 2),
          passing,
          points.length,
          peso(reference, 2)
        )}
      >
        {points.map(({ days, hourly, keepsUp }) => (
          <div
            key={days}
            className="slot"
            style={{
              left: `calc(var(--thumb) / 2 + (100% - var(--thumb)) * ${days / (points.length - 1)})`,
            }}
            title={t.terms.sliderValue(t.onsiteDays(days, count(days)), peso(hourly, 2))}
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
          <span>{t.terms.current(peso(reference, 2))}</span>
        </div>
      </div>
    </figure>
  )
}
