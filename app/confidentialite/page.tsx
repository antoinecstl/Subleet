import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  alternates: { canonical: '/confidentialite' },
}

export default function ConfidentialitePage() {
  return (
    <article>
      <header className="prose-head">
        <h1>Politique de confidentialité</h1>
        <p className="note">Dernière mise à jour : avril 2026</p>
      </header>
      <div className="prose">
        <h2>Responsable du traitement</h2>
        <p>Subleet est responsable du traitement des données personnelles collectées via le site <strong>subleet.com</strong>.</p>
        <p>Contact DPO : <a href="mailto:contact@subleet.com">contact@subleet.com</a></p>

        <h2>Données collectées</h2>
        <p>Dans le cadre de l'utilisation du formulaire de contact, nous collectons les données suivantes :</p>
        <ul>
          <li>Nom et prénom</li>
          <li>Adresse email</li>
          <li>Numéro de téléphone</li>
          <li>Sujet et contenu du message</li>
        </ul>
        <p>Ces données sont collectées uniquement avec votre consentement explicite et ne sont utilisées que pour répondre à votre demande.</p>

        <h2>Finalités du traitement</h2>
        <p>Vos données sont traitées pour :</p>
        <ul>
          <li>Répondre à vos demandes de contact et de renseignement</li>
          <li>Assurer le suivi commercial des prospects qui en font la demande</li>
          <li>Améliorer la qualité de nos services</li>
        </ul>

        <h2>Durée de conservation</h2>
        <p>Les données collectées via le formulaire de contact sont conservées pendant <strong>3 ans</strong> à compter du dernier contact, sauf demande de suppression de votre part.</p>

        <h2>Partage des données</h2>
        <p>Subleet ne vend, ne loue et ne partage pas vos données personnelles avec des tiers à des fins commerciales. Vos données peuvent être transmises à nos prestataires techniques (hébergement, envoi d'email) dans le strict cadre de l'exécution de leurs services, et uniquement dans les limites nécessaires à ces traitements.</p>

        <h2>Vos droits</h2>
        <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants :</p>
        <ul>
          <li><strong>Droit d'accès</strong> — consulter les données que nous détenons vous concernant</li>
          <li><strong>Droit de rectification</strong> — corriger des données inexactes</li>
          <li><strong>Droit à l'effacement</strong> — demander la suppression de vos données</li>
          <li><strong>Droit à la portabilité</strong> — recevoir vos données dans un format structuré</li>
          <li><strong>Droit d'opposition</strong> — vous opposer au traitement de vos données</li>
        </ul>
        <p>Pour exercer ces droits, contactez-nous à <a href="mailto:contact@subleet.com">contact@subleet.com</a>. Vous pouvez également adresser une réclamation à la <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>

        <h2>Cookies</h2>
        <p>Ce site n'utilise pas de cookies de traçage ou publicitaires. Les seuls cookies éventuellement déposés sont des cookies techniques nécessaires au bon fonctionnement du site (session, préférences), qui n'impliquent pas de traitement de données personnelles.</p>
      </div>
    </article>
  )
}
