import { useMemo, useRef, useState } from 'react'
import {
  estimate,
  onsiteDaysOf,
  paysAtLeast,
  withOnsiteDays,
  withSalary,
  type Estimate,
  type Offer,
} from '../../engine/estimate'
import { payRange } from '../../engine/rules'
import { byOnsiteDays, matchingSalary, mostOnsiteDays } from '../../engine/solve'
import { payField, type Kind } from '../../form/fields'
import type { OfferForm } from '../../form/validate'
import { useText } from '../../text'
import { Button } from '../components/Button'
import { Slider } from '../components/Slider'
import { count, peso, pesos } from '../../text/format'
import { OnsiteDaysChart } from './OnsiteDaysChart'
import { hours, losesMoney, monthlyCash } from '../words'
import { WriteMessage, type Drafts } from './WriteMessage'

interface Props {
  current: Estimate
  offer: Offer
  /** The kind of work offered. It decides how pay is quoted. */
  kind: Kind
  currentKind: Kind
  onUse: (part: Partial<OfferForm>) => void
  drafts: Drafts
  onDraft: (start: string, edited: string) => void
}

export function Terms({ current, offer, kind, currentKind, onUse, drafts, onDraft }: Props) {
  const t = useText()
  const say = t.terms
  const quoted = payField(kind)
  const offered = onsiteDaysOf(offer)
  const [salary, setSalary] = useState(offer.salary)
  const [onsiteDays, setOnsite] = useState(offered)
  const salarySlider = useRef<HTMLInputElement>(null)
  const travels = offer.mode !== 'remote'

  // The two suggestions describe the offer as entered, not the sliders.
  const { match, limit } = useMemo(
    () => ({ match: matchingSalary(current, offer), limit: mostOnsiteDays(current, offer) }),
    [current, offer]
  )

  const message = { currentKind, drafts, onDraft }

  if (losesMoney(current))
    return (
      <section className="terms">
        <div className="terms-words">
          <h2>{say.title}</h2>
          <p>{say.currentLoses}</p>
          <WriteMessage {...message} suggestions={null} />
        </div>
      </section>
    )

  const repriced = withSalary(offer, salary)
  const tried = travels ? withOnsiteDays(repriced, onsiteDays) : repriced
  const endsExemption = !!offer.minimumWage && !tried.minimumWage
  const job = estimate(tried)
  const changed = salary !== offer.salary || onsiteDays !== offered

  // Daily pay is a smaller number, so its slider moves in smaller steps.
  const range = payRange[offer.work ?? 'employee']
  const step = kind === 'daily' ? 5 : 100
  const round = step * 10
  // The lowest slider position of a minimum-wage offer stands for its exact pay.
  const lowest = Math.floor(offer.salary / step) * step
  const position = !offer.minimumWage
    ? salary
    : salary === offer.salary
      ? lowest
      : Math.max(salary, lowest + step)
  const low = offer.minimumWage
    ? lowest
    : Math.max(
        range.min,
        Math.floor(Math.min(offer.salary * 0.7, match ?? Infinity) / round) * round
      )
  const high = Math.min(
    range.max,
    Math.ceil((Math.max(offer.salary, match ?? 0) * 1.3) / round) * round
  )

  const enoughNow = paysAtLeast(estimate(offer), current)
  // An offer with centavos can match just below the first whole peso that does.
  const showMatch = match !== null && !(enoughNow && (offer.minimumWage || match > offer.salary))
  const showLimit = travels && limit !== null
  const ways = Number(showMatch) + Number(showLimit)
  const gap = job.hourly - current.hourly
  const perHour = peso(job.hourly, 2)
  const inWords = (days: number) => t.onsiteDays(days, count(days))
  const intro = enoughNow
    ? ways
      ? say.alreadyWithin
      : say.already
    : ways === 2
      ? say.either
      : ways === 1
        ? say.one
        : say.nothing(pesos(range.max))

  return (
    <section className="terms" aria-labelledby="terms-title">
      <div className="terms-words">
        <h2 id="terms-title">{say.title}</h2>
        <p>
          {say.earns(peso(current.hourly, 2))} {intro}
        </p>
        {ways > 0 && (
          <dl className="asks">
            {showMatch && (
              <div>
                <dt>
                  {pesos(match)} {say.per[quoted]}
                </dt>
                <dd>
                  {say.onSchedule(say.basic[quoted], enoughNow)}
                  {!enoughNow && match <= offer.salary && !offer.minimumWage && ` ${say.sssStep}`}
                  {offer.minimumWage &&
                    estimate(withSalary(offer, match)).regularTaxYear > 0 &&
                    ` ${say.allowsForTax}`}
                </dd>
                {match !== offer.salary && (
                  <dd>
                    <Button
                      look="link"
                      onClick={() => {
                        setSalary(match)
                        // The slider then tells screen readers the new pay and hourly figure.
                        salarySlider.current?.focus()
                      }}
                    >
                      {say.tryPay(pesos(match))}
                    </Button>
                  </dd>
                )}
              </div>
            )}
            {showLimit && (
              <div>
                <dt>{limit === 0 ? say.remote : say.atMost(inWords(limit))}</dt>
                <dd>
                  {say.eachMonth(pesos(offer.salary))}
                  {limit === offer.days && ` ${say.everyWorkday}`}
                </dd>
              </div>
            )}
          </dl>
        )}
        {travels && limit === null && ways > 0 && <p>{say.onsiteNotEnough(pesos(offer.salary))}</p>}
        <WriteMessage
          {...message}
          suggestions={{
            kind,
            workdays: offer.days,
            offered: { pay: offer.salary, ...(travels && { days: offered }) },
            tried: { pay: salary, ...(travels && { days: onsiteDays }) },
            triedIsBetter: !losesMoney(job) && job.hourly > estimate(offer).hourly,
            // Pay that already matches gives no reason to ask for more.
            matchingPay: enoughNow ? null : match,
            matchingDays: travels && !enoughNow ? limit : null,
          }}
        />
      </div>

      <div className="try">
        <h3>{say.tryOther}</h3>
        <Slider
          ref={salarySlider}
          label={t.fields[quoted].label}
          shown={pesos(salary)}
          spoken={say.sliderValue(pesos(salary), perHour)}
          min={low}
          max={high}
          step={step}
          value={position}
          onChange={(next) => setSalary(offer.minimumWage ? Math.max(next, offer.salary) : next)}
        />
        {travels && (
          <div className="days">
            <OnsiteDaysChart
              points={byOnsiteDays(current, tried)}
              reference={current.hourly}
              selected={onsiteDays}
              onSelect={setOnsite}
            />
            <Slider
              label={t.fields.onsiteDays.label}
              shown={count(onsiteDays)}
              spoken={say.sliderValue(inWords(onsiteDays), perHour)}
              min={0}
              max={offer.days}
              value={onsiteDays}
              onChange={setOnsite}
            />
          </div>
        )}
        <p className="tried">
          {say.leaves(peso(monthlyCash(job)), hours(job.totalTime, t))}{' '}
          {losesMoney(job)
            ? say.loses
            : `${say.eachHour(perHour)} ${gap === 0 ? say.noGap : say.gap(peso(Math.abs(gap), 2), gap > 0)}`}
          {endsExemption && ` ${say.endsExemption}`}
        </p>
        <div className="actions">
          <Button
            disabled={!changed}
            onClick={() =>
              onUse({
                [quoted]: count(salary),
                // Taxed allowances do not fit minimum-wage work, so any old amount must not come back.
                ...(endsExemption && { kind: 'private', allowance: '0' }),
                ...(travels && {
                  mode: tried.mode,
                  ...(tried.mode === 'hybrid' && { onsiteDays: String(onsiteDays) }),
                }),
              })
            }
          >
            {say.use}
          </Button>
          <Button
            look="link"
            disabled={!changed}
            onClick={() => {
              setSalary(offer.salary)
              setOnsite(offered)
              // This button turns off now, so the cursor needs a new place.
              salarySlider.current?.focus()
            }}
          >
            {say.undo}
          </Button>
        </div>
      </div>
    </section>
  )
}
