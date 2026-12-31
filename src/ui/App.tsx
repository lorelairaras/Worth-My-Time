import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { estimate } from '../engine/estimate'
import { rules } from '../engine/rules'
import { example } from '../form/example'
import { fieldId, type Side } from '../form/fields'
import { readOffer, type Form, type OfferForm, type Problem } from '../form/validate'
import { languages, TextContext, type Language } from '../text'
import { Answer } from './answer/Answer'
import { Breakdown } from './answer/Breakdown'
import { Button } from './components/Button'
import { Choice } from './components/Choice'
import { ConfirmReset } from './offers/ConfirmReset'
import { FileActions } from './offers/FileActions'
import { HowItWorks } from './HowItWorks'
import { OfferSheet } from './offers/OfferSheet'
import { Scene } from './scenes/Scene'
import { themes, useSettings } from './settings'
import { ShortNames } from './answer/ShortNames'
import { ShareSummary } from './answer/ShareSummary'
import { moodOf } from './scenes/Sulit'
import { Terms } from './terms/Terms'
import { shortVerdict, verdict } from './words'
import type { Drafts } from './terms/WriteMessage'

type OpenDialog = 'how' | 'share' | 'reset' | null

const languageOptions = (Object.keys(languages) as Language[]).map((value) => ({
  value,
  label: languages[value].name,
  lang: value,
}))

export function App() {
  const { language, theme, chooseLanguage, chooseTheme } = useSettings()
  const t = languages[language].text
  const [form, setForm] = useState<Form>(example)
  const [touched, setTouched] = useState<ReadonlySet<string>>(new Set())
  const [open, setOpen] = useState<OpenDialog>(null)
  const [drafts, setDrafts] = useState<Drafts>({})
  const [spoken, setSpoken] = useState('')
  const [answerBelow, setAnswerBelow] = useState(false)
  const answer = useRef<HTMLElement>(null)

  const change = (side: Side, part: Partial<OfferForm>) =>
    setForm((now) => ({ ...now, [side]: { ...now[side], ...part } }))
  const clearTaxedItems = (side: Side) =>
    setForm((now) => ({
      ...now,
      own: now.own.map((item) => (item.type === 'taxed' ? { ...item, [side]: '0' } : item)),
    }))
  const startFrom = (next: Form) => {
    setForm(next)
    setTouched(new Set())
  }

  // Everything below is worked out again from the form each time it changes.
  const read = {
    a: readOffer('a', form.a, form.own, t),
    b: readOffer('b', form.b, form.own, t),
  }
  const problems = [...read.a.problems, ...read.b.problems]
  const offers = { a: read.a.offer, b: read.b.offer }
  const jobs = problems.length ? null : { a: estimate(offers.a), b: estimate(offers.b) }
  const headline = jobs ? verdict(jobs.a, jobs.b, t) : t.problems.fix(problems.length)
  const mood = jobs ? moodOf(jobs.a, jobs.b) : 'puzzled'
  const short = jobs && shortVerdict(jobs.a, jobs.b)

  // Wait for a pause in typing before a screen reader announces the result.
  useEffect(() => {
    const timer = setTimeout(() => setSpoken(headline), 800)
    return () => clearTimeout(timer)
  }, [headline])

  // Show the short result bar only while the full answer is further down the page.
  useEffect(() => {
    if (!answer.current) return
    const observer = new IntersectionObserver(([entry]) =>
      setAnswerBelow(!!entry && !entry.isIntersecting && entry.boundingClientRect.top > 0)
    )
    observer.observe(answer.current)
    return () => observer.disconnect()
  }, [])

  // Safari does not focus a button when it is clicked, and the dialog returns focus on closing.
  const opens = (which: OpenDialog) => (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.focus()
    setOpen(which)
  }

  const goTo = ({ side, field }: Problem) => {
    const id = fieldId(side, field)
    setTouched((now) => new Set(now).add(id))
    const box = document.getElementById(id)
    // The mistake may be inside the part that is folded away.
    const folded = box?.closest('details')
    if (folded) folded.open = true
    box?.focus()
  }

  return (
    <TextContext value={t}>
      <a className="skip" href="#answer">
        {t.skip}
      </a>
      <header className="top">
        <p className="wordmark">
          <img src="./icon.svg" alt="" width="36" height="36" />
          Worth My Time PH
        </p>
        <div className="settings">
          <Choice
            name="language"
            label={t.settings.language}
            options={languageOptions}
            value={language}
            onChange={chooseLanguage}
          />
          <Choice
            name="theme"
            label={t.settings.theme}
            options={themes.map((value) => ({ value, label: t.settings[value] }))}
            value={theme}
            onChange={chooseTheme}
          />
          <Button look="link" onClick={opens('how')}>
            {t.how.title}
          </Button>
        </div>
      </header>
      <main>
        <div className="split">
          <div className="entry">
            <h1>{t.intro.question}</h1>
            <p className="lead">{t.intro.lead}</p>
            <OfferSheet
              form={form}
              problems={problems}
              touched={touched}
              onChange={change}
              onOwnChange={(own) => setForm((now) => ({ ...now, own }))}
              onLeave={(id) => setTouched((now) => new Set(now).add(id))}
            />
            <div className="after-sheet">
              <p>{t.intro.stays}</p>
              <Button look="link" onClick={opens('reset')}>
                {t.reset.action}
              </Button>
              <FileActions form={form} onOpen={startFrom} />
            </div>
          </div>
          <section
            className="answer"
            id="answer"
            ref={answer}
            aria-label={t.answer.label}
            tabIndex={-1}
          >
            <div className="answer-inner">
              <h2 className="verdict">{headline}</h2>
              <Scene key={mood + form.b.mode} mode={form.b.mode} mood={mood} sign={t.signs[mood]} />
              {jobs ? (
                <Answer
                  jobs={jobs}
                  offers={offers}
                  kinds={{ a: form.a.kind, b: form.b.kind }}
                  onShare={opens('share')}
                />
              ) : (
                <ul className="problems">
                  {problems.map((p) => (
                    <li key={p.side + p.field}>
                      <button type="button" onClick={() => goTo(p)}>
                        {t.sides[p.side]}, {p.label}: {p.message}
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
              // A new key restarts the sliders. What hourly pay leaves out does not affect them.
              key={JSON.stringify([
                jobs.a.cashYear,
                jobs.a.totalTime,
                { ...offers.b, hmo: 0, perks: 0, signing: 0 },
              ])}
              current={jobs.a}
              offer={offers.b}
              kind={form.b.kind}
              currentKind={form.a.kind}
              drafts={drafts}
              onDraft={(start, edited) => setDrafts((now) => ({ ...now, [start]: edited }))}
              onUse={(part) => {
                change('b', part)
                // The same goes for taxed items, which this kind of work left out.
                if (part.kind) clearTaxedItems('b')
                // The sliders restart from the new offer, so move focus to its answer.
                answer.current?.focus()
              }}
            />
            <Breakdown jobs={jobs} form={form} />
          </>
        )}
        <ShortNames />
      </main>
      <footer>
        <p>{t.footer.estimate(t.reviewed)}</p>
        <p className="print-only">{t.footer.rates(rules.version)}</p>
      </footer>
      {answerBelow && (
        <a className="peek" href="#answer">
          {short ? (
            <>
              <span>
                {t.sides.b}: <b>{short.month}</b> {t.peek.month}
              </span>
              {short.hour && (
                <span>
                  <b>{short.hour}</b> {t.peek.hour}
                </span>
              )}
            </>
          ) : (
            <span>{t.peek.check}</span>
          )}
          <span className="peek-go">{t.peek.go}</span>
        </a>
      )}
      <p className="sr" role="status">
        {spoken}
      </p>
      {open === 'how' && <HowItWorks onClose={() => setOpen(null)} />}
      {open === 'share' && jobs && <ShareSummary jobs={jobs} onClose={() => setOpen(null)} />}
      {open === 'reset' && (
        <ConfirmReset
          onClose={() => setOpen(null)}
          onReset={() => {
            startFrom(example)
            setDrafts({})
            setOpen(null)
          }}
        />
      )}
    </TextContext>
  )
}
