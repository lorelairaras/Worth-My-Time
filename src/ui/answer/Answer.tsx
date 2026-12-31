import type { MouseEventHandler } from 'react'
import type { Estimate, Offer } from '../../engine/estimate'
import { sides, type Kind, type Side } from '../../form/fields'
import { useText } from '../../text'
import { Button } from '../components/Button'
import { CompareTable } from '../components/CompareTable'
import { peso } from '../../text/format'
import { MonthBlocks } from './MonthBlocks'
import { hours, losesMoney, monthlyCash } from '../words'

interface Props {
  jobs: Record<Side, Estimate>
  offers: Record<Side, Offer>
  kinds: Record<Side, Kind>
  onShare: MouseEventHandler<HTMLButtonElement>
}

export function Answer({ jobs, offers, kinds, onShare }: Props) {
  const t = useText()
  const widest = Math.max(20, ...sides.map((s) => offers[s].days))
  const assumptions = [...new Set(sides.map((s) => t.kind.assumes[kinds[s]]))].filter(Boolean)
  return (
    <>
      <CompareTable
        className="figures"
        name={t.answer.figures}
        rows={[
          { label: t.answer.month, value: (s) => peso(monthlyCash(jobs[s])) },
          {
            label: t.answer.hour,
            value: (s) => (losesMoney(jobs[s]) ? t.answer.atALoss : peso(jobs[s].hourly, 2)),
          },
        ]}
      />
      <p className="basis">{t.answer.note}</p>
      <div className="actions">
        <Button look="light" onClick={onShare}>
          {t.answer.share}
        </Button>
        <Button look="light" onClick={() => window.print()}>
          {t.answer.print}
        </Button>
      </div>
      <div className="months">
        <h3>
          {t.answer.blocks} <span className="key">{t.answer.travel}</span>
        </h3>
        {sides.map((s) => (
          <figure key={s}>
            <figcaption>
              <b>{t.sides[s]}</b>
              <span>
                {t.answer.time(
                  hours(jobs[s].workTime, t),
                  jobs[s].travelTime > 0 ? hours(jobs[s].travelTime, t) : null
                )}
              </span>
            </figcaption>
            <MonthBlocks
              side={s}
              days={offers[s].days}
              workHours={offers[s].hours}
              onsiteDays={jobs[s].onsiteDays}
              travelHours={offers[s].minutes / 60}
              widest={widest}
            />
          </figure>
        ))}
      </div>
      <div className="notes">
        {sides.some((s) => offers[s].leave) && <p>{t.answer.leave}</p>}
        {sides.map(
          (s) =>
            jobs[s].signing > 0 && (
              <p key={s}>{t.answer.signing(t.sides[s], peso(jobs[s].signing))}</p>
            )
        )}
        {assumptions.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </>
  )
}
