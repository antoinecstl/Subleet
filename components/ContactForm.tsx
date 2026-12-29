'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CONTACT_SUBJECTS } from '@/lib/contact-subjects'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function ContactForm({ initialSubject }: { initialSubject: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '')
    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${field('firstName')} ${field('lastName')}`.trim(),
          email: field('email'),
          phone: field('phone'),
          subject: field('subject'),
          message: field('message'),
          website: field('website'),
        }),
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.error || 'Erreur inconnue')
      setStatus('success')
    } catch (err: unknown) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Une erreur est survenue.')
    }
  }

  if (status === 'success') {
    return (
      <div className="stack" role="status">
        <h2>Message envoyé.</h2>
        <p className="lead soft">Merci. Nous le lisons et revenons vers vous par email.</p>
        <button type="button" className="button" onClick={() => setStatus('idle')}>Envoyer un autre message</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="half">
        Prénom
        <input name="firstName" autoComplete="given-name" required />
      </label>
      <label className="half">
        Nom
        <input name="lastName" autoComplete="family-name" required />
      </label>
      <label className="half">
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="half">
        Téléphone
        <input name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label>
        Sujet (facultatif)
        <select name="subject" defaultValue={initialSubject}>
          <option value="">Choisir un sujet</option>
          {Object.entries(CONTACT_SUBJECTS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={7} maxLength={4000} required />
      </label>
      {status === 'error' && <p className="form-error" role="alert">{errorMsg}</p>}
      <button type="submit" className="button" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
      </button>
      <p className="note">
        Vos données sont traitées selon notre{' '}
        <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>
    </form>
  )
}
