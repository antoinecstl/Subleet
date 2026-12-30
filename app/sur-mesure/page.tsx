import type { Metadata } from 'next'
import Link from 'next/link'
import Closing from '@/components/Closing'
import OrderDemo from '@/components/OrderDemo'

export const metadata: Metadata = {
  title: 'Outils sur mesure pour les PME',
  description:
    'Commandes reçues par mail, devis, dossiers à compléter : Subleet développe l’outil qui prépare le travail, votre équipe valide. Essayez la démo.',
  alternates: { canonical: '/sur-mesure' },
}

const TASKS = [
  {
    title: 'Des demandes de devis à compléter',
    text: 'Repérer la dimension, la date ou la photo qui manque, puis préparer la question à poser au client.',
  },
  {
    title: 'Des dossiers avec pièces à fournir',
    text: 'Inscriptions, ouvertures de compte, locations : voir d’un coup d’œil ce qui est reçu et ce qu’il faut relancer.',
  },
  {
    title: 'Des changements de dernière minute',
    text: 'Relier un mail à la commande concernée, montrer ce qui change et mettre la fiche à jour une fois accepté.',
  },
  {
    title: 'Des échéances à surveiller',
    text: 'Soldes, cautions, renouvellements : lister ce qui arrive à terme et préparer les messages.',
  },
]

const STEPS = [
  { title: 'On regarde la tâche', text: 'Vous nous montrez comment vous faites aujourd’hui, avec de vrais exemples : mails, fichiers, exceptions.' },
  { title: 'On livre une première version', text: 'Elle traite un seul problème, avec vos données. Votre équipe l’essaie sur son travail réel.' },
  { title: 'On élargit si elle sert', text: 'Nous corrigeons ce qui gêne, puis nous ajoutons la suite seulement si l’outil est utilisé.' },
]

export default function CustomPage() {
  return (
    <>
      <header className="page-head field">
        <h1>Un outil fait pour votre façon de travailler.</h1>
        <p className="lead">
          Vous recopiez des mails dans un tableau, un devis ou un logiciel&nbsp;? Nous
          développons l’outil qui prépare ce travail. Votre équipe relit et valide.
        </p>
        <div className="actions">
          <a href="#demo" className="button">Essayer la démo</a>
          <Link href="/contact?subject=product" className="link">Parler de votre besoin</Link>
        </div>
      </header>

      <section id="demo" className="field demo-wrap" aria-labelledby="demo-title">
        <div className="stack">
          <h2 id="demo-title">Du bon de commande au devis</h2>
          <p className="lead">
            Choisissez un exemple, changez le texte ou joignez un fichier Excel. L’outil
            retrouve les articles, calcule le devis et signale ce qui mérite un coup d’œil.
          </p>
        </div>
        <OrderDemo />
        <p className="note">
          Catalogue, tarifs et clients fictifs. La démo applique des règles de lecture
          simples à douze articles. Le vôtre partirait de votre catalogue, de vos tarifs
          et de votre boîte mail.
        </p>
      </section>

      <section className="band">
        <div className="split">
          <h2>Le même principe pour d’autres tâches</h2>
          <p className="lead soft">
            Ce qui revient chaque semaine, suit des règles et oblige quelqu’un à recopier
            ou à vérifier.
          </p>
        </div>
        <ul className="rows">
          {TASKS.map(task => (
            <li key={task.title} className="row">
              <h3>{task.title}</h3>
              <p className="soft">{task.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="band night">
        <h2>Comment ça se passe</h2>
        <ul className="facts gap">
          {STEPS.map(step => (
            <li key={step.title}><h3>{step.title}</h3><p className="soft">{step.text}</p></li>
          ))}
        </ul>
      </section>

      <Closing />
    </>
  )
}
