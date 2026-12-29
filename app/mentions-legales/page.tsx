import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions légales',
  alternates: { canonical: '/mentions-legales' },
}

export default function MentionsLegalesPage() {
  return (
    <article>
      <header className="prose-head">
        <h1>Mentions légales</h1>
        <p className="note">Dernière mise à jour : avril 2026</p>
      </header>
      <div className="prose">
        <h2>Éditeur du site</h2>
        <p>Le site <strong>subleet.com</strong> est édité par Subleet, entreprise individuelle.</p>
        <p>Responsable de la publication : Subleet</p>
        <p>Contact : <a href="mailto:contact@subleet.com">contact@subleet.com</a></p>

        <h2>Hébergement</h2>
        <p>Ce site est hébergé par <strong>Vercel Inc.</strong></p>
        <p>340 Pine Street, Suite 701, San Francisco, CA 94104, États-Unis</p>
        <p><a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a></p>

        <h2>Propriété intellectuelle</h2>
        <p>L'ensemble du contenu de ce site (textes, images, visuels, logotypes, code source) est la propriété exclusive de Subleet et est protégé par les lois françaises et internationales relatives à la propriété intellectuelle.</p>
        <p>Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans autorisation écrite préalable.</p>

        <h2>Responsabilité</h2>
        <p>Subleet s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, Subleet ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition.</p>
        <p>Subleet se réserve le droit de corriger à tout moment le contenu du site et décline toute responsabilité pour tout dommage résultant d'une intrusion frauduleuse ou d'une utilisation des informations publiées.</p>

        <h2>Liens hypertextes</h2>
        <p>Le site peut contenir des liens vers des sites tiers. Subleet n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu ou leurs pratiques.</p>

        <h2>Droit applicable</h2>
        <p>Les présentes mentions légales sont soumises au droit français. En cas de litige, et après échec de toute tentative de résolution amiable, les tribunaux français seront seuls compétents.</p>
      </div>
    </article>
  )
}
