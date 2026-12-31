import { useRef, useState } from 'react'
import type { Kind } from '../../form/fields'
import { languages, useText, type Language } from '../../text'
import { Button } from '../components/Button'
import { Choice } from '../components/Choice'
import { CopyText } from '../components/CopyText'
import { Dialog } from '../components/Dialog'
import { Select } from '../components/Select'
import { TextArea } from '../components/TextArea'
import { asksFor, hasBlanks, writeMessage, type Ask, type Suggestions } from './messages'

/** Edited messages, stored under the text each one started from. */
export type Drafts = Record<string, string>

interface Props {
  suggestions: Suggestions | null
  currentKind: Kind
  drafts: Drafts
  onDraft: (start: string, edited: string) => void
}

/** A few words of encouragement and the button that opens a ready message. */
export function WriteMessage({ suggestions, currentKind, drafts, onDraft }: Props) {
  const t = useText()
  const say = t.message
  const [open, setOpen] = useState(false)
  // A choice lasts until the sliders move. Then the terms just tried come first again.
  const sliders = JSON.stringify(suggestions?.tried)
  const [chosen, setChosen] = useState<{ ask: Ask; sliders: string | undefined } | null>(null)
  const [language, setLanguage] = useState<Language | null>(null)

  const box = useRef<HTMLTextAreaElement>(null)

  const asks = asksFor(suggestions)
  const kept = chosen?.sliders === sliders ? chosen?.ask : undefined
  const ask = asks.find((a) => a === kept) ?? asks[0] ?? 'allowance'
  const appLanguage: Language = t === languages.fil.text ? 'fil' : 'en'
  const written = language ?? appLanguage
  const start = writeMessage(ask, suggestions, languages[written].text)
  const text = drafts[start] ?? start
  const kind = ask === 'allowance' ? currentKind : suggestions?.kind

  return (
    <div className="write">
      <p>{say.worth}</p>
      <Button
        onClick={(e) => {
          // Safari does not focus a clicked button, and closing returns focus to it.
          e.currentTarget.focus()
          setOpen(true)
        }}
      >
        {say.open}
      </Button>
      {open && (
        <Dialog title={say.title} onClose={() => setOpen(false)}>
          <div className="message">
            <p>{say.intro}</p>
            <div>
              <label htmlFor="message-ask">{say.about}</label>
              <Select
                id="message-ask"
                options={asks.map((value) => ({ value, label: say.abouts[value] }))}
                value={ask}
                onChange={(next) => setChosen({ ask: next, sliders })}
              />
            </div>
            <div>
              <p id="message-language">{say.language}</p>
              <Choice
                name="message-language"
                labelledBy="message-language"
                options={(Object.keys(languages) as Language[]).map((value) => ({
                  value,
                  label: languages[value].name,
                  lang: value,
                }))}
                value={written}
                onChange={setLanguage}
              />
            </div>
            <TextArea
              ref={box}
              id="message-text"
              label={say.box}
              lang={written}
              rows={18}
              value={text}
              aria-describedby="message-tips"
              onChange={(edited) => onDraft(start, edited)}
            />
            <p id="message-tips">
              {say.tips}
              {kind === 'government' && ` ${say.government}`}
            </p>
            <CopyText key={text} text={text} reminder={hasBlanks(text) ? say.fillIn : undefined} />
            <div>
              <Button
                look="link"
                disabled={text === start}
                onClick={() => {
                  onDraft(start, start)
                  // This button turns off now, so the cursor needs a new place.
                  box.current?.focus()
                }}
              >
                {say.restart}
              </Button>
            </div>
          </div>
        </Dialog>
      )}
    </div>
  )
}
