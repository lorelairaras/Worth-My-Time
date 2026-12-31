import { useState } from 'react'
import { useText } from '../../text'
import { Button } from './Button'

/**
 * Copies text and says how it went. `reminder` is added when copying worked.
 * Give it the text as its key, so new text clears the old result.
 */
export function CopyText({ text, reminder }: { text: string; reminder?: string }) {
  const { share } = useText()
  const [result, setResult] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setResult(reminder ? `${share.copied} ${reminder}` : share.copied)
    } catch {
      setResult(share.blocked)
    }
  }
  return (
    <div className="actions">
      <Button onClick={copy}>{share.copy}</Button>
      <span role="status">{result}</span>
    </div>
  )
}
