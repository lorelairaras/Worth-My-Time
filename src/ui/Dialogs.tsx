import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import type { Estimate } from '../engine/estimate'
import { rules } from '../engine/rules'
import { summary } from './words'

function Dialog({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: ReactNode
}) {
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
        <button type="button" className="quiet" onClick={onClose}>
          Close
        </button>
      </div>
      {children}
    </dialog>
  )
}

export function ConfirmReset({ onClose, onReset }: { onClose: () => void; onReset: () => void }) {
  return (
    <Dialog title="Reset both jobs?" onClose={onClose}>
      <p>Everything you typed is replaced with the made-up example. This cannot be undone.</p>
      <div className="actions">
        <button type="button" onClick={onReset}>
          Reset to the example
        </button>
      </div>
    </Dialog>
  )
}

export function ShareSummary({ a, b, onClose }: { a: Estimate; b: Estimate; onClose: () => void }) {
  const [withAmounts, setWithAmounts] = useState(false)
  const [result, setResult] = useState('')
  const text = summary(a, b, withAmounts)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setResult('Copied.')
    } catch {
      setResult('Your browser blocked copying. Select the text above and copy it.')
    }
  }
  return (
    <Dialog title="Share a summary" onClose={onClose}>
      <p className="share-text">{text}</p>
      <label className="check">
        <input
          type="checkbox"
          checked={withAmounts}
          onChange={(e) => {
            setWithAmounts(e.target.checked)
            setResult('')
          }}
        />
        Include peso amounts
      </label>
      <div className="actions">
        <button type="button" onClick={copy}>
          Copy text
        </button>
        <span role="status">{result}</span>
      </div>
    </Dialog>
  )
}

const Source = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

export function HowItWorks({ onClose }: { onClose: () => void }) {
  return (
    <Dialog title="How it works" onClose={onClose}>
      <h3>What you keep</h3>
      <p>
        Basic pay, less your SSS, PhilHealth, Pag-IBIG and income tax, less what the job costs you.
        Tax is spread evenly over the year, so a real payslip can differ from month to month.
      </p>
      <h3>What an hour earns</h3>
      <p>
        What is left for the year, including 13th month and bonuses, divided by all hours of work
        and travel. HMO is shown separately because you cannot spend it.
      </p>
      <h3>What to ask for</h3>
      <p>
        The lowest whole-peso salary, or the most onsite days, that keeps each hour worth at least
        what it is now. It says nothing about growth, safety, or how the job feels.
      </p>
      <h3>Rates used</h3>
      <ul>
        <li>
          <Source href="https://www.sss.gov.ph/wp-content/uploads/2024/12/2025-SSS-Contribution-Table-rev.pdf">
            SSS
          </Source>
          : 5% of your salary credit, from ₱5,000 to ₱35,000 in steps of ₱500.
        </li>
        <li>
          <Source href="https://www.philhealth.gov.ph/advisories/2025/PA2025-0002.pdf">
            PhilHealth
          </Source>
          : 2.5% of basic pay, counted from ₱10,000 to ₱100,000.
        </li>
        <li>
          <Source href="https://mfbm.bangsamoro.gov.ph/wp-content/uploads/2024/08/BBC-2024-004.pdf">
            Pag-IBIG
          </Source>
          : 2% of basic pay, up to ₱200.
        </li>
        <li>
          <Source href="https://lawphil.net/statutes/repacts/ra2017/ra_10963_2017.html">
            Income tax
          </Source>
          : the yearly table in force since January 2023. The first ₱90,000 of 13th month and other
          bonuses is tax-free. If you choose Minimum wage, basic pay is not taxed, but after a raise
          above the minimum all of it counts for income tax. For minimum-wage earners, how the part
          of bonuses above ₱90,000 is taxed is our assumption, waiting for a payroll review.
        </li>
        <li>
          <Source href="https://bwc.dole.gov.ph/wp-content/uploads/2026/11/LA-21-26-Guidelines-on-the-Payment-of-Thirteenth-Month-Pay.pdf">
            13th month
          </Source>
          : one twelfth of the basic pay you earn in the year.
        </li>
      </ul>
      <p>
        On {rules.reviewed}, the SSS, Pag-IBIG and tax figures were read in official documents.
        PhilHealth's rate was confirmed only through other published guides, and the latest 13th
        month advisory could not be opened. No newer schedule for 2027 was found. Rule set{' '}
        {rules.version}.
      </p>
      <h3>What it leaves out</h3>
      <p>Allowances, overtime, holiday pay, loans, part of a year, and more than one employer.</p>
      <h3>Your privacy</h3>
      <p>
        There is no account, tracking or saving. Reloading the page clears what you typed. A PDF you
        save does contain your pay, so keep it somewhere private.
      </p>
    </Dialog>
  )
}
