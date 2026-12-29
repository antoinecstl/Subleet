import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="message stack">
      <h1>Cette page n’existe pas.</h1>
      <p className="lead soft">Elle a peut-être été déplacée, ou l’adresse contient une erreur.</p>
      <Link href="/" className="button">Revenir à l’accueil</Link>
    </section>
  )
}
