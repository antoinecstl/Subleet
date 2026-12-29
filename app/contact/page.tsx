import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import Mark from '@/components/Mark'
import { CONTACT_SUBJECTS } from '@/lib/contact-subjects'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Un logiciel à construire, une question sur Fi-Hub ou HubAgent : écrivez à Subleet.',
  alternates: { canonical: '/contact' },
}

type Props = { searchParams: Promise<{ subject?: string | string[] }> }

export default async function ContactPage({ searchParams }: Props) {
  const { subject } = await searchParams
  const initial = typeof subject === 'string' && Object.hasOwn(CONTACT_SUBJECTS, subject) ? subject : ''

  return (
    <section className="field contact">
      <Mark />
      <div className="stack">
        <h1>Écrivez-nous.</h1>
        <p className="lead">
          Dites-nous ce que vous voulez faire, pour qui, et ce qui vous bloque
          aujourd’hui. Quelques lignes suffisent pour commencer.
        </p>
        <a href="mailto:contact@subleet.com" className="link">contact@subleet.com</a>
      </div>
      <div className="sheet">
        <ContactForm key={initial} initialSubject={initial} />
      </div>
    </section>
  )
}
