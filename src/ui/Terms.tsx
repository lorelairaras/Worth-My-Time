import { useMemo, useRef, useState } from 'react'
import {
  estimate,
  officeDaysOf,
  paysAtLeast,
  withOfficeDays,
  withSalary,
  type Estimate,
  type Offer,
} from '../engine/estimate'
import { payroll } from '../engine/payroll'
import { salaryRange } from '../engine/rules'
import { byOfficeDays, matchingSalary, mostOfficeDays } from '../engine/solve'
import type { OfferForm } from '../form/validate'
import { count, hours, peso, plural } from './format'
import { OfficeDaysChart } from './OfficeDaysChart'
import { losesMoney, monthlyCash } from './words'

interface Props {
  current: Estimate
  offer: Offer
  onUse: (part: Partial<OfferForm>) => void
}

export function Terms({ current, offer, onUse }: Props) {
  const offered = officeDaysOf(offer)
  const [salary, setSalary] = useState(offer.salary)
  const [office, setOffice] = useState(offered)
  const salarySlider = useRef<HTMLInputElement>(null)
  const travels = offer.mode !== 'remote'

  // The two suggestions describe the offer as entered, not the sliders.
  const { match, limit } = useMemo(
    () => ({ match: matchingSalary(current, offer), limit: mostOfficeDays(current, offer) }),
    [current, offer]
  )

  const repriced = withSalary(offer, salary)
  const tried = travels ? withOfficeDays(repriced, office) : repriced
  const endsExemption = !!offer.minimumWage && !tried.minimumWage
  const job = estimate(tried)
  const changed = salary !== offer.salary || office !== offered

  if (losesMoney(current))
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
  // The lowest slider position of a minimum-wage offer stands for its exact pay.
  const hundred = Math.floor(offer.salary / 100) * 100
  const position = !offer.minimumWage
    ? salary
    : salary === offer.salary
      ? hundred
      : Math.max(salary, hundred + 100)
  const low = offer.minimumWage
    ? hundred
    : Math.max(salaryRange.min, Math.floor((offer.salary * 0.7) / thousand) * thousand)
  const high = Math.min(
    salaryRange.max,
    Math.ceil((Math.max(offer.salary, match ?? 0) * 1.3) / thousand) * thousand
  )
  const enoughNow = paysAtLeast(estimate(offer), current)
  // An offer with centavos can match just below the first whole peso that does.
  const showMatch = match !== null && !(enoughNow && (offer.minimumWage || match > offer.salary))
  const ways = Number(showMatch) + Number(travels && limit !== null)
  const gap = job.hourly - current.hourly

  return (
    <section className="terms" aria-labelledby="terms-title">
      <div className="terms-words">
        <h2 id="terms-title">What to ask for</h2>
        <p>
          Your current job earns you {peso(current.hourly, 2)} per hour.{' '}
          {enoughNow
            ? `The offer already matches or beats that${ways ? ', within these limits:' : '.'}`
            : ways === 2
              ? 'The offer would match that with either of these:'
              : ways === 1
                ? 'The offer would match that with this:'
                : 'No basic pay up to ₱5 million would match that with these hours and costs.'}
        </p>
        {ways > 0 && (
          <dl className="asks">
            {showMatch && (
              <div>
                <dt>{peso(match * 100)} a month</dt>
                <dd>
                  basic pay{enoughNow && ' at least'}, on the offered schedule.
                  {!enoughNow &&
                    match <= offer.salary &&
                    !offer.minimumWage &&
                    ' The offer is just past a step in SSS contributions, so it leaves slightly less than this lower pay.'}
                  {offer.minimumWage &&
                    payroll(match, offer.bonus).regularTaxYear > 0 &&
                    ' This allows for income tax, because it is above the minimum wage.'}
                </dd>
                {match !== offer.salary && (
                  <dd>
                    <button
                      type="button"
                      className="quiet"
                      onClick={() => {
                        setSalary(match)
                        // The slider then tells screen readers the new pay and hourly figure.
                        salarySlider.current?.focus()
                      }}
                    >
                      Try {peso(match * 100)}
                    </button>
                  </dd>
                )}
              </div>
            )}
            {travels && limit !== null && (
              <div>
                <dt>{limit === 0 ? 'Fully remote' : `${plural(limit, 'onsite day')} at most`}</dt>
                <dd>
                  each month, at the offered {peso(offer.salary * 100)}.
                  {limit === offer.days && ' That is every workday.'}
                </dd>
              </div>
            )}
          </dl>
        )}
        {travels && limit === null && ways > 0 && (
          <p>Fewer onsite days would not be enough on their own at {peso(offer.salary * 100)}.</p>
        )}
      </div>

      <div className="try">
        <h3>Try other terms</h3>
        <label className="slider">
          <span>
            Basic pay each month <b>{peso(salary * 100)}</b>
          </span>
          <input
            ref={salarySlider}
            type="range"
            min={low}
            max={high}
            step={100}
            value={position}
            aria-valuetext={`${peso(salary * 100)}, ${peso(job.hourly, 2)} per hour`}
            onChange={(e) => {
              const next = Number(e.target.value)
              setSalary(offer.minimumWage ? Math.max(next, offer.salary) : next)
            }}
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
        <p className="tried">
          These terms leave you <b>{peso(monthlyCash(job))}</b> a month and take{' '}
          <b>{hours(job.totalTime)}</b>.{' '}
          {losesMoney(job) ? (
            'That costs you more than it pays over a year.'
          ) : (
            <>
              Each hour earns <b>{peso(job.hourly, 2)}</b>,{' '}
              {gap === 0
                ? 'the same as your current job.'
                : `${peso(Math.abs(gap), 2)} ${gap > 0 ? 'more' : 'less'} than your current job.`}
            </>
          )}
          {endsExemption && ' This is above minimum wage, so all basic pay counts for income tax.'}
        </p>
        <div className="actions">
          <button
            type="button"
            disabled={!changed}
            onClick={() =>
              onUse({
                salary: count(salary),
                ...(endsExemption && { kind: 'private' }),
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
