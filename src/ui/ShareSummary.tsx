import { useState } from 'react'
import type { Estimate } from '../engine/estimate'
import type { Side } from '../form/fields'
import { useText } from '../text'
import { Button } from './components/Button'
import { Checkbox } from './components/Checkbox'
import { Dialog } from './components/Dialog'
import { summary } from './words'

interface Props {
  jobs: Record<Side, Estimate>
  onClose: () => void
}

/** Text to copy into a chat. It hides pay unless the user asks to include it. */
export function ShareSummary({ jobs, onClose }: Props) {
  const t = useText()
  const [withAmounts, setWithAmounts] = useState(false)
  const [result, setResult] = useState('')
  const text = summary(jobs.a, jobs.b, withAmounts, t)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setResult(t.share.copied)
    } catch {
      setResult(t.share.blocked)
    }
  }
  return (
    <Dialog title={t.answer.share} onClose={onClose}>
      <p className="share-text">{text}</p>
      <Checkbox
        label={t.share.withAmounts}
        checked={withAmounts}
        onChange={(checked) => {
          setWithAmounts(checked)
          setResult('')
        }}
      />
      <div className="actions">
        <Button onClick={copy}>{t.share.copy}</Button>
        <span role="status">{result}</span>
      </div>
    </Dialog>
  )
}
