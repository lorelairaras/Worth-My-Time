import { useText } from '../../text'

/** What SSS, HMO and other short names mean. Always on the page, because the form uses them. */
export function ShortNames() {
  const t = useText()
  return (
    <section className="short-names" aria-labelledby="short-names-title">
      <h2 id="short-names-title">{t.shortNames.title}</h2>
      <dl>
        {t.shortNames.list.map(([name, meaning]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{meaning}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
