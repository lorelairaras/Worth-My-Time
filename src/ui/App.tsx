import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { estimate } from '../engine/estimate'
import { rules } from '../engine/rules'
import { example } from '../form/example'
import { fieldId, fieldOf, isCovered, notCovered, sideName, sides, type Side } from '../form/fields'
import { readOffer, type Form, type OfferForm, type Problem } from '../form/validate'
import { Answer } from './Answer'
import { Breakdown } from './Breakdown'
import { ConfirmReset, HowItWorks, ShareSummary } from './Dialogs'
import { OfferSheet } from './OfferSheet'
import { Terms } from './Terms'
import { shortVerdict, verdict } from './words'

type Open = 'how' | 'share' | 'reset' | null

export function App() {
  const [form, setForm] = useState<Form>(example)
  const [touched, setTouched] = useState<ReadonlySet<string>>(new Set())
  const [open, setOpen] = useState<Open>(null)
  const [spoken, setSpoken] = useState('')
  const [answerBelow, setAnswerBelow] = useState(false)
  const answer = useRef<HTMLElement>(null)

  const change = (side: Side, part: Partial<OfferForm>) =>
    setForm((now) => ({ ...now, [side]: { ...now[side], ...part } }))

  const outside = sides.flatMap((side) => {
    const { kind } = form[side]
    return isCovered(kind) ? [] : [{ side, reason: notCovered[kind] }]
  })
  const read = { a: readOffer('a', form.a), b: readOffer('b', form.b) }
  const problems = [...read.a.problems, ...read.b.problems]
  const jobs =
    outside.length || problems.length
      ? null
      : { a: estimate(read.a.offer), b: estimate(read.b.offer) }
  const headline = jobs
    ? verdict(jobs.a, jobs.b)
    : outside.length
      ? 'This kind of work is not covered yet.'
      : `Fix ${problems.length === 1 ? 'this' : 'these'} to see the answer.`
  const short = jobs && shortVerdict(jobs.a, jobs.b)

  // Wait for a pause in typing before a screen reader announces the result.
  useEffect(() => {
    const timer = setTimeout(() => setSpoken(headline), 800)
    return () => clearTimeout(timer)
  }, [headline])

  useEffect(() => {
    if (!answer.current) return
    const observer = new IntersectionObserver(([entry]) =>
      setAnswerBelow(!!entry && !entry.isIntersecting && entry.boundingClientRect.top > 0)
    )
    observer.observe(answer.current)
    return () => observer.disconnect()
  }, [])

  // Safari does not focus a button when it is clicked, and the dialog returns focus on closing.
  const opens = (which: Open) => (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.focus()
    setOpen(which)
  }

  const goTo = ({ side, field }: Problem) => {
    setTouched((now) => new Set(now).add(fieldId(side, field)))
    document.getElementById(fieldId(side, field))?.focus()
  }

  return (
    <>
      <header className="top">
        <p className="wordmark">
          <img src="./icon.svg" alt="" width="28" height="28" />
          Worth My Time PH
        </p>
        <button type="button" className="quiet" onClick={opens('how')}>
          How it works
        </button>
      </header>
      <main>
        <div className="split">
          <div className="entry">
            <h1>Is the new job worth your time?</h1>
            <p className="lead">
              Compare two jobs in the Philippines by what you keep and the hours they take. The
              numbers below are made up, so type over them.
            </p>
            <OfferSheet
              form={form}
              problems={problems}
              touched={touched}
              onChange={change}
              onLeave={(id) => setTouched((now) => new Set(now).add(id))}
            />
            <div className="after-sheet">
              <p>What you type stays in this browser tab. It is not saved or sent.</p>
              <button type="button" className="quiet" onClick={opens('reset')}>
                Reset to the example
              </button>
            </div>
          </div>
          <section className="answer" id="answer" ref={answer} aria-label="Answer" tabIndex={-1}>
            <div className="answer-inner">
              <h2 className="verdict">{headline}</h2>
              {jobs ? (
                <Answer
                  a={jobs.a}
                  b={jobs.b}
                  offers={{ a: read.a.offer, b: read.b.offer }}
                  onShare={opens('share')}
                />
              ) : outside.length ? (
                outside.map(({ side, reason }) => (
                  <p key={side}>
                    <strong>{sideName[side]}:</strong> {reason}
                  </p>
                ))
              ) : (
                <ul className="problems">
                  {problems.map((p) => (
                    <li key={p.side + p.field}>
                      <button type="button" onClick={() => goTo(p)}>
                        {sideName[p.side]}, {fieldOf(p.field).label.toLowerCase()}: {p.message}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
        {jobs && (
          <>
            <Terms
              key={JSON.stringify([jobs.a.cashYear, jobs.a.totalTime, { ...read.b.offer, hmo: 0 }])}
              current={jobs.a}
              offer={read.b.offer}
              onUse={(part) => {
                change('b', part)
                // The sliders restart from the new offer, so move focus to its answer.
                answer.current?.focus()
              }}
            />
            <Breakdown a={jobs.a} b={jobs.b} form={form} />
          </>
        )}
      </main>
      <footer>
        <p>
          A planning estimate for a full year in a private company, using rates published as of 31
          December 2026. No payroll professional has reviewed it. Confirm an offer with the
          employer.
        </p>
        <p className="print-only">
          Rates: SSS 5% of salary credit up to ₱35,000. PhilHealth 2.5% of pay from ₱10,000 to
          ₱100,000. Pag-IBIG 2% up to ₱200. Income tax table in force since January 2023, with
          ₱90,000 of bonuses tax-free. Minimum-wage basic pay is exempt. Rule set {rules.version}.
        </p>
      </footer>
      {answerBelow && (
        <a className="peek" href="#answer">
          {short ? (
            <>
              <span>
                <b>{short.month}</b> a month
              </span>
              {short.hour && (
                <span>
                  <b>{short.hour}</b> an hour
                </span>
              )}
            </>
          ) : (
            <span>{outside.length ? 'Not covered yet' : 'Check your entries'}</span>
          )}
          <span className="peek-go">See answer</span>
        </a>
      )}
      <p className="sr" role="status">
        {spoken}
      </p>
      {open === 'how' && <HowItWorks onClose={() => setOpen(null)} />}
      {open === 'share' && jobs && <ShareSummary {...jobs} onClose={() => setOpen(null)} />}
      {open === 'reset' && (
        <ConfirmReset
          onClose={() => setOpen(null)}
          onReset={() => {
            setForm(example)
            setTouched(new Set())
            setOpen(null)
          }}
        />
      )}
    </>
  )
}
