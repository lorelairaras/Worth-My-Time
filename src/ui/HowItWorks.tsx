import { rules } from '../engine/rules'
import { useText } from '../text'
import { Dialog } from './components/Dialog'

/** Official documents, in the order of `how.rates` in the text files. */
const sources = [
  'https://www.sss.gov.ph/wp-content/uploads/2024/12/2025-SSS-Contribution-Table-rev.pdf',
  'https://www.philhealth.gov.ph/advisories/2025/PA2025-0002.pdf',
  'https://mfbm.bangsamoro.gov.ph/wp-content/uploads/2024/08/BBC-2024-004.pdf',
  'https://lawphil.net/statutes/repacts/ra2017/ra_10963_2017.html',
  'https://bwc.dole.gov.ph/wp-content/uploads/2026/11/LA-21-26-Guidelines-on-the-Payment-of-Thirteenth-Month-Pay.pdf',
  'https://lawphil.net/statutes/repacts/ra1997/ra_8291_1997.html',
  'https://www.dbm.gov.ph/wp-content/uploads/GAA/GAA2026/VolumeIB/GENPRO.pdf',
  'https://bir-cdn.bir.gov.ph/local/pdf/RR%20No.%208-2018.pdf',
  'https://bir-cdn.bir.gov.ph/BIR/pdf/RR%20No.%2029-2025%20digest%20FINAL.pdf',
  'https://nwpc.dole.gov.ph/wp-content/uploads/2024/11/Workers-Statutory-Monetary-Benefits-Handbook-2024-Edition.pdf',
]

export function HowItWorks({ onClose }: { onClose: () => void }) {
  const t = useText()
  const { how } = t
  return (
    <Dialog title={how.title} onClose={onClose}>
      {how.sections.map(([title, text]) => (
        <section key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </section>
      ))}
      <h3>{how.ratesTitle}</h3>
      <p>{how.links}</p>
      <ul>
        {how.rates.map(([name, text], i) => (
          <li key={name}>
            <a href={sources[i]} target="_blank" rel="noopener noreferrer">
              {name} ({t.newTab})
            </a>
            : {text}
          </li>
        ))}
      </ul>
      <p>{how.checked(t.reviewed, rules.version)}</p>
      <h3>{how.leftOutTitle}</h3>
      <p>{how.leftOut}</p>
      <h3>{how.privacyTitle}</h3>
      <p>{how.privacy}</p>
    </Dialog>
  )
}
