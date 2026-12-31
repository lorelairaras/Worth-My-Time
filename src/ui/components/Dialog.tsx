import { useEffect, useId, useRef, type ReactNode } from 'react'
import { useText } from '../../text'
import { Button } from './Button'

interface Props {
  title: string
  onClose: () => void
  children: ReactNode
}

/** A window over the page. Closing it returns to the button that opened it. */
export function Dialog({ title, onClose, children }: Props) {
  const t = useText()
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const opener = document.activeElement
    const dialog = ref.current
    dialog?.showModal()
    return () => {
      dialog?.close()
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
    >
      <div className="dialog-head">
        <h2 id={id}>{title}</h2>
        <Button look="link" onClick={onClose}>
          {t.close}
        </Button>
      </div>
      {children}
    </dialog>
  )
}
