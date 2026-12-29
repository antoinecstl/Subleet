import Link from 'next/link'
import Mark from './Mark'

export default function Closing() {
  return (
    <section className="band field closing">
      <Mark />
      <div className="stack">
        <h2>Un logiciel à construire&nbsp;?</h2>
        <p className="lead">
          Décrivez le besoin, le contexte et les contraintes. Nous vous répondons
          avec un premier avis concret.
        </p>
        <div className="actions">
          <Link href="/contact" className="button">Nous écrire</Link>
          <a href="mailto:contact@subleet.com" className="link">contact@subleet.com</a>
        </div>
      </div>
    </section>
  )
}
