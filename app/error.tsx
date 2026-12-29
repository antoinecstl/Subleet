'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('[App error]', error)
  }, [error])

  return (
    <section className="message stack">
      <h1>La page n’a pas pu s’afficher.</h1>
      <p className="lead soft">Réessayez. Si le problème continue, écrivez-nous à contact@subleet.com.</p>
      <div className="actions">
        <button type="button" onClick={reset} className="button">Réessayer</button>
        <Link href="/" className="link">Revenir à l’accueil</Link>
      </div>
    </section>
  )
}
