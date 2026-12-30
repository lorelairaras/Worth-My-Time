import type { MouseEventHandler } from 'react'
import type { Estimate, Offer } from '../engine/estimate'
import { sideName, sides, type Side } from '../form/fields'
import { hours, peso } from './format'
import { MonthBlocks } from './MonthBlocks'
import { losesMoney, monthlyCash } from './words'

interface Props {
  a: Estimate
  b: Estimate
  offers: Record<Side, Offer>
  onShare: MouseEventHandler<HTMLButtonElement>
}

export function Answer({ a, b, offers, onShare }: Props) {
  const jobs = { a, b }
  const widest = Math.max(20, ...sides.map((s) => offers[s].days))
  return (
    <>
      <table className="figures">
        <thead>
          <tr>
            <td />
            {sides.map((s) => (
              <th scope="col" key={s}>
                {sideName[s]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Left each month after costs</th>
            {sides.map((s) => (
              <td key={s}>{peso(monthlyCash(jobs[s]))}</td>
            ))}
          </tr>
          <tr>
            <th scope="row">Earned per hour, with travel</th>
            {sides.map((s) => (
              <td key={s}>{losesMoney(jobs[s]) ? 'At a loss' : peso(jobs[s].hourly, 2)}</td>
            ))}
          </tr>
        </tbody>
      </table>
      <div className="months">
        <h3>
          One month, one block per hour <span className="key">Travel</span>
        </h3>
        {sides.map((s) => (
          <figure key={s}>
            <figcaption>
              <b>{sideName[s]}</b>
              <span>
                {hours(jobs[s].workTime)} work
                {jobs[s].commuteTime > 0 && ` and ${hours(jobs[s].commuteTime)} travel`}
              </span>
            </figcaption>
            <MonthBlocks
              side={s}
              days={offers[s].days}
              workHours={offers[s].hours}
              officeDays={jobs[s].officeDays}
              travelHours={offers[s].minutes / 60}
              widest={widest}
            />
          </figure>
        ))}
      </div>
      <p className="note">The hourly figure includes your 13th month and bonuses, after tax.</p>
      <div className="actions">
        <button type="button" onClick={onShare}>
          Share a summary
        </button>
        <button type="button" onClick={() => window.print()}>
          Print or save as PDF
        </button>
      </div>
    </>
  )
}
