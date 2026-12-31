import { useText } from '../../text'
import { Button } from '../components/Button'
import { Dialog } from '../components/Dialog'

export function ConfirmReset({ onClose, onReset }: { onClose: () => void; onReset: () => void }) {
  const t = useText()
  return (
    <Dialog title={t.reset.title} onClose={onClose}>
      <p>{t.reset.warning}</p>
      <div className="actions">
        <Button onClick={onReset}>{t.reset.action}</Button>
      </div>
    </Dialog>
  )
}
