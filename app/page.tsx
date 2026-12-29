import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Closing from '@/components/Closing'
import Mark from '@/components/Mark'
import { BLOG_POSTS } from '@/lib/blog-posts'
import { PRODUCTS } from '@/lib/products'
import overview from '@/public/assets/fi-hub/apercu-synthese.webp'
import overviewMobile from '@/public/assets/fi-hub/apercu-synthese-mobile.webp'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const OVERVIEW_ALT =
  'Vue d’ensemble de Fi-Hub : patrimoine total, performance de l’année hors apports, évolution sur un an et répartition par compte.'

const ACTORS = { client: 'Patient', agent: 'Agent', team: 'Équipe' } as const

const RUN: { who: keyof typeof ACTORS; text: string }[] = [
  { who: 'client', text: '« Bonjour, je ne pourrai pas venir jeudi. »' },
  { who: 'agent', text: 'Retrouve le rendez-vous dans l’agenda et cherche les créneaux du même praticien.' },
  { who: 'agent', text: 'Propose mardi à 9 h ou mercredi à 14 h.' },
  { who: 'client', text: '« Mardi, c’est parfait. »' },
  { who: 'agent', text: 'Déplace le rendez-vous, met à jour le CRM et envoie la confirmation.' },
  { who: 'team', text: 'Voit le changement dans son tableau de bord et reprend la main sur les cas particuliers.' },
]

const SERVICES = [
  {
    title: 'Logiciels et SaaS',
    text: 'Du modèle de données à l’interface, avec une architecture que votre équipe pourra maintenir.',
  },
  {
    title: 'IA intégrée à vos outils',
    text: 'Assistants internes, recherche dans vos documents, extraction de données, agents capables d’agir dans vos logiciels.',
  },
  {
    title: 'Portails, tableaux de bord, back-offices',
    text: 'Des interfaces rapides et lisibles pour les gens qui s’en servent toute la journée.',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero field">
        <h1>Subleet conçoit et édite des logiciels.</h1>
        <div className="mark">
          <Mark bars={false} className="ring" />
          {PRODUCTS.map((product, index) => (
            <a key={product.id} href={`#${product.id}`} className={`bar bar-${index + 1}`}>
              <strong>{product.name}</strong>
              <span>{product.tagline}</span>
            </a>
          ))}
        </div>
        <div className="hero-text">
          <p className="lead">
            Deux produits en ligne, et du développement sur mesure pour les
            entreprises qui ont besoin d’un outil bien à elles.
          </p>
          <Link href="/contact" className="button">Parler de votre projet</Link>
        </div>
      </section>

      <section id="fi-hub" className="band">
        <div className="split">
          <h2>Fi-Hub réunit vos PEA, CTO, livrets et assurances-vie.</h2>
          <div className="stack">
            <p className="lead">
              L’application sépare ce que vous avez versé de ce que vos placements
              ont rapporté, puis compare le résultat à l’indice de votre choix.
            </p>
            <div className="actions">
              <a href="https://fi-hub.subleet.com" className="button">Ouvrir Fi-Hub</a>
              <Link href="/products#fi-hub" className="link">Voir en détail</Link>
            </div>
          </div>
        </div>
        <figure className="shot">
          <div className="panel">
            <Image src={overview} alt={OVERVIEW_ALT} className="only-large" sizes="(max-width: 1240px) 90vw, 1130px" />
            <Image src={overviewMobile} alt={OVERVIEW_ALT} className="only-small" sizes="90vw" />
          </div>
          <figcaption className="note">Capture de l’application avec un portefeuille fictif.</figcaption>
        </figure>
      </section>

      <section id="hubagent" className="band night">
        <div className="split">
          <h2>HubAgent met des agents IA au travail dans vos opérations.</h2>
          <div className="stack">
            <p className="lead">
              Rendez-vous, support, relances&nbsp;: l’agent comprend la demande, agit dans
              vos outils et rend la main quand la situation sort du cadre.
            </p>
            <div className="actions">
              <a href="https://hubagent.subleet.com" className="button">Découvrir HubAgent</a>
              <Link href="/products#hubagent" className="link">Voir en détail</Link>
            </div>
          </div>
        </div>
        <div className="lanes">
          <div className="lanes-head" aria-hidden="true">
            {Object.values(ACTORS).map(actor => <span key={actor}>{actor}</span>)}
          </div>
          <ol>
            {RUN.map(step => (
              <li key={step.text} className={step.who}>
                <p><span className="who">{ACTORS[step.who]}</span>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="note">Exemple fictif&nbsp;: un patient déplace son rendez-vous dans une clinique.</p>
        </div>
      </section>

      <section className="band">
        <div className="split">
          <h2>Nous développons aussi pour vous.</h2>
          <p className="lead soft">
            Nous partons de votre façon de travailler, livrons une première version
            fiable, puis l’élargissons si elle sert vraiment.
          </p>
        </div>
        <ul className="rows">
          {SERVICES.map(service => (
            <li key={service.title} className="row">
              <h3>{service.title}</h3>
              <p className="soft">{service.text}</p>
            </li>
          ))}
        </ul>
        <div className="heading gap-wide">
          <h2>Sur le blog</h2>
          <Link href="/blog" className="link">Tous les articles</Link>
        </div>
        <ul className="rows">
          {BLOG_POSTS.slice(0, 3).map(post => (
            <li key={post.id}>
              <Link href={`/blog/${post.slug}`} className="row">
                <h3>{post.title}</h3>
                <p className="soft">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Closing />
    </>
  )
}
