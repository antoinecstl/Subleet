import type { Metadata } from 'next'
import Link from 'next/link'
import OrderDemo from '@/components/OrderDemo'

export const metadata: Metadata = {
  title: 'Démo : du bon de commande au devis',
  description: 'Un bon de commande arrive par mail ou en Excel, un devis se prépare. Essayez avec un exemple ou avec votre propre texte.',
  alternates: { canonical: '/demo/bon-de-commande' },
  // Page destinée aux prospects à qui l'on envoie le lien.
  robots: { index: false },
}

const REAL = [
  { title: 'Votre catalogue', text: 'Vos références, vos conditionnements, vos tarifs par client et vos minimums de commande.' },
  { title: 'Votre boîte mail', text: 'Les commandes sont repérées à leur arrivée, avec leurs pièces jointes Excel ou PDF.' },
  { title: 'Votre logiciel', text: 'Le devis validé rejoint l’outil que vous utilisez déjà, quand celui-ci permet de s’y connecter.' },
]

export default function OrderDemoPage() {
  return (
    <>
      <header className="page-head field">
        <h1>Le bon de commande arrive par mail. Le devis est prêt à relire.</h1>
        <p className="lead">
          Choisissez un exemple, changez le texte ou joignez un fichier Excel. L’outil
          retrouve les articles, calcule le devis et signale ce qui mérite un coup d’œil.
        </p>
      </header>

      <div className="field demo-wrap">
        <OrderDemo />
        <p className="note">Catalogue, tarifs et clients fictifs. La démo applique des règles de lecture simples à un catalogue de douze articles.</p>
      </div>

      <section className="band">
        <h2>Ce qui changerait chez vous</h2>
        <ul className="facts gap">
          {REAL.map(item => (
            <li key={item.title}><h3>{item.title}</h3><p className="soft">{item.text}</p></li>
          ))}
        </ul>
        <div className="actions gap">
          <Link href="/contact?subject=product" className="button">Parler de vos commandes</Link>
          <a href="mailto:antoine@subleet.com" className="link">antoine@subleet.com</a>
        </div>
      </section>
    </>
  )
}
