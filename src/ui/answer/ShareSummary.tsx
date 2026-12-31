import { useState } from 'react'
import type { Estimate } from '../../engine/estimate'
import type { Side } from '../../form/fields'
import { useText } from '../../text'
import { Checkbox } from '../components/Checkbox'
import { CopyText } from '../components/CopyText'
import { Dialog } from '../components/Dialog'
import { summary } from '../words'

interface Props {
  jobs: Record<Side, Estimate>
  onClose: () => void
}

/** Text to copy into a chat. It hides pay unless the user asks to include it. */
export function ShareSummary({ jobs, onClose }: Props) {
  const t = useText()
  const [withAmounts, setWithAmounts] = useState(false)
  const text = summary(jobs.a, jobs.b, withAmounts, t)
  return (
    <Dialog title={t.answer.share} onClose={onClose}>
      <p className="share-text">{text}</p>
      <Checkbox label={t.share.withAmounts} checked={withAmounts} onChange={setWithAmounts} />
      <CopyText key={text} text={text} />
    </Dialog>
  )
}
