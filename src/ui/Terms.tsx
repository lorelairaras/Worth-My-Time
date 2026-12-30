import { useMemo, useState } from 'react'
import {
  estimate,
  officeDaysOf,
  withOfficeDays,
  type Estimate,
  type Offer,
} from '../engine/estimate'
import { salaryRange } from '../engine/rules'
import { byOfficeDays, matchingSalary, mostOfficeDays } from '../engine/solve'
import type { OfferForm } from '../form/validate'
import { count, hours, peso, plural } from './format'
import { OfficeDaysChart } from './OfficeDaysChart'
import { monthlyCash } from './words'

interface Props {
  current: Estimate
  offer: Offer
  onUse: (part: Partial<OfferForm>) => void
}

export function Terms({ current, offer, onUse }: Props) {
  const offered = officeDaysOf(offer)
  const [salary, setSalary] = useState(offer.salary)
  const [office, setOffice] = useState(offered)
  const travels = offer.mode !== 'remote'

  // The two suggestions describe the offer as entered, not the sliders.
  const { match, limit } = useMemo(
    () => ({ match: matchingSalary(current, offer), limit: mostOfficeDays(current, offer) }),
    [current, offer]
  )

  const tried = travels ? withOfficeDays({ ...offer, salary }, office) : { ...offer, salary }
  const job = estimate(tried)
  const changed = salary !== offer.salary || office !== offered

  if (current.cashYear <= 0)
    return (
      <section className="terms">
        <h2>What to ask for</h2>
        <p>
          Your current job costs more than it pays with these numbers, so there is no hourly pay to
          match. Any offer that leaves you with cash is ahead.
        </p>
      </section>
    )

  const thousand = 1_000
  const low = Math.max(salaryRange.min, Math.floor((offer.salary * 0.7) / thousand) * thousand)
  const high = Math.min(
    salaryRange.max,
    Math.ceil((Math.max(offer.salary, match ?? 0) * 1.3) / thousand) * thousand
  )
  const gap = job.hourly - current.hourly

  return (
    <section className="terms" aria-labelledby="terms-title">
      <div className="terms-words">
        <h2 id="terms-title">What to ask for</h2>
        <p>
          Your current job earns you {peso(current.hourly, 2)} per hour. The offer would match that
          with either of these:
        </p>
        <dl className="asks">
          <div>
            <dt>
              {match === null ? 'No salary up to ₱5 million' : `${peso(match * 100)} a month`}
            </dt>
            <dd>
              basic pay, on the offered schedule.{' '}
              {match !== null && match <= offer.salary && 'The offer already pays this or more.'}
            </dd>
          </div>
          {travels && (
            <div>
              <dt>
                {limit === null
                  ? 'No number of onsite days'
                  : limit === 0
                    ? 'Fully remote'
                    : `${plural(limit, 'onsite day')} at most`}
              </dt>
              <dd>
                each month, at the offered {peso(offer.salary * 100)}.{' '}
                {limit === offer.days && 'That is every workday, so the schedule is fine as it is.'}
                {limit === null && 'Only better pay or lower costs would close the gap.'}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className="try">
        <h3>Try other terms</h3>
        <label className="slider">
          <span>
            Basic pay each month <b>{peso(salary * 100)}</b>
          </span>
          <input
            type="range"
            min={low}
            max={high}
            step={100}
            value={salary}
            aria-valuetext={peso(salary * 100)}
            onChange={(e) => setSalary(Number(e.target.value))}
          />
        </label>
        {travels && (
          <div className="days">
            <OfficeDaysChart
              points={byOfficeDays(current, tried)}
              reference={current.hourly}
              selected={office}
              onSelect={setOffice}
            />
            <label className="slider">
              <span>
                Onsite days each month <b>{count(office)}</b>
              </span>
              <input
                type="range"
                min={0}
                max={offer.days}
                value={office}
                aria-valuetext={`${plural(office, 'onsite day')}, ${peso(job.hourly, 2)} per hour`}
                onChange={(e) => setOffice(Number(e.target.value))}
              />
            </label>
          </div>
        )}
        <p className="tried" aria-live="polite">
          These terms leave you <b>{peso(monthlyCash(job))}</b> a month and take{' '}
          <b>{hours(job.totalTime)}</b>. Each hour earns <b>{peso(job.hourly, 2)}</b>,{' '}
          {gap === 0
            ? 'the same as your current job.'
            : `${peso(Math.abs(gap), 2)} ${gap > 0 ? 'more' : 'less'} than your current job.`}
        </p>
        <div className="actions">
          <button
            type="button"
            disabled={!changed}
            onClick={() =>
              onUse({
                salary: count(salary),
                ...(travels && {
                  mode: tried.mode,
                  ...(tried.mode === 'hybrid' && { office: String(office) }),
                }),
              })
            }
          >
            Use these terms in the offer
          </button>
          <button
            type="button"
            className="quiet"
            disabled={!changed}
            onClick={() => {
              setSalary(offer.salary)
              setOffice(offered)
            }}
          >
            Undo
          </button>
        </div>
      </div>
    </section>
  )
}
