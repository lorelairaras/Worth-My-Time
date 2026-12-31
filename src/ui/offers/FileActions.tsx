import { useRef, useState } from 'react'
import { fromFile, toFile } from '../../form/file'
import { example } from '../../form/example'
import type { Form } from '../../form/validate'
import { useText } from '../../text'
import { Button } from '../components/Button'

/** Far bigger than any file this app writes. */
const largestFile = 100_000

/** Leaving a box adds commas to its number. That is not a change. */
const sameNumbers = (a: Form, b: Form) =>
  toFile(a).replaceAll(',', '') === toFile(b).replaceAll(',', '')

interface Props {
  form: Form
  onOpen: (form: Form) => void
}

/** Lets people keep their numbers in a file of their own, because the app keeps none. */
export function FileActions({ form, onOpen }: Props) {
  const t = useText()
  const openButton = useRef<HTMLButtonElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const [result, setResult] = useState<'saved' | 'opened' | 'undone' | 'failed' | null>(null)

  // Opening a file replaces everything typed, so it can be undone until the next change.
  const [swap, setSwap] = useState<{ before: Form; opened: Form } | null>(null)

  const canUndo = swap !== null && sameNumbers(swap.opened, form)

  const save = () => {
    const address = URL.createObjectURL(new Blob([toFile(form)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = address
    link.download = 'worth-my-time.json'
    link.click()
    // Some phones read the file a moment after the click.
    setTimeout(() => URL.revokeObjectURL(address), 10_000)
    setResult('saved')
  }
  const open = async (file: File | undefined) => {
    if (!file) return
    const saved =
      file.size > largestFile ? null : fromFile(await file.text().catch(() => ''), example)
    if (saved) {
      setSwap({ before: form, opened: saved })
      onOpen(saved)
    }
    setResult(saved ? 'opened' : 'failed')
  }

  return (
    <div className="file">
      <p className="hint">{t.file.note}</p>
      <div className="actions">
        <Button look="link" onClick={save}>
          {t.file.save}
        </Button>
        <Button ref={openButton} look="link" onClick={() => picker.current?.click()}>
          {t.file.open}
        </Button>
        <input
          ref={picker}
          type="file"
          accept=".json,application/json"
          hidden
          aria-label={t.file.open}
          onChange={(e) => {
            void open(e.target.files?.[0])
            // Lets the same file be chosen again.
            e.target.value = ''
          }}
        />
        <span role="status">{result && (result !== 'opened' || canUndo) && t.file[result]}</span>
        {canUndo && (
          <Button
            look="link"
            onClick={() => {
              onOpen(swap.before)
              setResult('undone')
              openButton.current?.focus()
            }}
          >
            {t.file.undo}
          </Button>
        )}
      </div>
    </div>
  )
}
