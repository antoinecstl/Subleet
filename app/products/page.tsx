import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import positions from '@/public/assets/fi-hub/positions-pru.webp'
import accounts from '@/public/assets/fi-hub/comptes-mobile.webp'
import benchmark from '@/public/assets/fi-hub/benchmark-mobile.webp'
import history from '@/public/assets/fi-hub/cours-operations-mobile.webp'
import dividends from '@/public/assets/fi-hub/dividendes-mobile.webp'

export const metadata: Metadata = {
  title: 'Produits',
  description: 'Fi-Hub pour suivre son patrimoine et ses performances, HubAgent pour déployer des agents IA dans ses opérations.',
  alternates: { canonical: '/products' },
}

const SCREENS = [
  { image: accounts, title: 'Compte par compte', text: 'Apports, dividendes et performance de chaque enveloppe depuis le 1er janvier.' },
  { image: benchmark, title: 'Face à un indice', text: 'CAC 40, S&P 500, MSCI World… avec l’écart affiché, même quand il est défavorable.' },
  { image: history, title: 'Titre par titre', text: 'Chaque achat, vente et dividende placé sur le cours, à sa date.' },
  { image: dividends, title: 'Les dividendes', text: 'Le total reçu, l’évolution par année et le rendement sur coût. Offre Pro.' },
]

const FI_HUB_LIMITS = [
  { title: 'Pas d’accès à votre banque', text: 'Vous saisissez vos opérations, ou vous importez un relevé que vous validez ligne par ligne.' },
  { title: 'Pas de conseil', text: 'Fi-Hub mesure, il ne recommande aucun placement.' },
  { title: 'Pas de publicité', text: 'Aucun traceur publicitaire. Vos données s’exportent et se suppriment à tout moment.' },
]

const USE_CASES = [
  { title: 'Rendez-vous', text: 'Arbitrer les créneaux, relancer les patients ou les clients, tenir les équipes informées.' },
  { title: 'Support', text: 'Comprendre chaque demande entrante, réunir les informations utiles et l’orienter, à toute heure.' },
  { title: 'Opérations', text: 'Garder le CRM à jour, repérer les écarts et préparer l’action suivante.' },
  { title: 'Relances', text: 'Retrouver les dossiers bloqués, choisir le bon canal et reprendre contact avec le contexte.' },
]

const PLATFORM = [
  { title: 'Branché sur l’existant', text: 'CRM, calendrier, téléphonie, email : l’agent travaille au-dessus de vos systèmes, sans les remplacer.' },
  { title: 'Testé en continu', text: 'Le comportement des agents est évalué sur des critères techniques et métier.' },
  { title: 'Piloté par votre équipe', text: 'Des garde-fous, des audits et des interfaces adaptées à votre façon de travailler.' },
]

export default function ProductsPage() {
  return (
    <>
      <header className="page-head">
        <h1>Deux logiciels, conçus et exploités par Subleet.</h1>
        <div className="actions">
          <a href="#fi-hub" className="link">Fi-Hub</a>
          <a href="#hubagent" className="link">HubAgent</a>
        </div>
      </header>

      <section id="fi-hub" className="band field">
        <div className="split">
          <h2>Fi-Hub, pour savoir ce que vos placements rapportent.</h2>
          <div className="stack">
            <p className="lead">
              Quantité, prix de revient, valeur, plus-value&nbsp;: tout est recalculé à
              partir de vos transactions. L’offre gratuite suffit pour suivre
              quelques comptes, sans carte bancaire.
            </p>
            <div className="actions">
              <a href="https://fi-hub.subleet.com" className="button">Ouvrir Fi-Hub</a>
              <Link href="/contact?subject=fihub" className="link">Poser une question</Link>
            </div>
          </div>
        </div>
        <Image
          src={positions}
          alt="Tableau des positions dans Fi-Hub : quantité, PRU, cours, variation du jour, valeur, poids et plus-value de chaque titre."
          className="gap only-large"
          style={{ borderRadius: 8 }}
          sizes="(max-width: 1240px) 90vw, 1240px"
          priority
        />
        <ul className="phones">
          {SCREENS.map(screen => (
            <li key={screen.title}>
              <div className="frame">
                <Image src={screen.image} alt="" sizes="(max-width: 1000px) 45vw, 290px" />
              </div>
              <h3>{screen.title}</h3>
              <p>{screen.text}</p>
            </li>
          ))}
        </ul>
        <p className="note" style={{ marginTop: 32, color: 'inherit' }}>Captures de l’application avec un portefeuille fictif.</p>
      </section>

      <section className="band">
        <h2>Ce que <span className="nb">Fi-Hub</span> ne fait pas</h2>
        <ul className="facts gap">
          {FI_HUB_LIMITS.map(item => (
            <li key={item.title}><h3>{item.title}</h3><p className="soft">{item.text}</p></li>
          ))}
        </ul>
      </section>

      <section id="hubagent" className="band night">
        <div className="split">
          <h2>HubAgent, pour confier le travail répétitif à des agents.</h2>
          <div className="stack">
            <p className="lead">
              Les opérations réelles sont pleines d’exceptions. HubAgent déploie des
              agents qui apprennent ce contexte et agissent sous le contrôle de vos
              équipes.
            </p>
            <div className="actions">
              <a href="https://hubagent.subleet.com" className="button">Découvrir HubAgent</a>
              <Link href="/contact?subject=hubagent" className="link">Demander une démo</Link>
            </div>
          </div>
        </div>
        <ul className="facts two gap">
          {USE_CASES.map(item => (
            <li key={item.title}><h3>{item.title}</h3><p className="soft">{item.text}</p></li>
          ))}
        </ul>
      </section>

      <section className="band">
        <h2>Une plateforme autour des agents</h2>
        <ul className="facts gap">
          {PLATFORM.map(item => (
            <li key={item.title}><h3>{item.title}</h3><p className="soft">{item.text}</p></li>
          ))}
        </ul>
      </section>
    </>
  )
}
