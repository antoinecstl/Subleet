import Link from 'next/link'
import Mark from './Mark'
import { PRODUCTS } from '@/lib/products'

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link href="/" className="brand" aria-label="Subleet, accueil">
          <Mark />
          Subleet
        </Link>
        <p>Édition de logiciels et développement sur mesure, en&nbsp;France.</p>
      </div>
      <div>
        <h2>Produits</h2>
        <ul>
          {PRODUCTS.map(product => (
            <li key={product.id}><a href={product.url}>{product.name}</a></li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Subleet</h2>
        <ul>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>
      <div>
        <h2>Légal</h2>
        <ul>
          <li><Link href="/mentions-legales">Mentions légales</Link></li>
          <li><Link href="/confidentialite">Confidentialité</Link></li>
        </ul>
      </div>
      <p className="note">© {new Date().getFullYear()} Subleet</p>
    </footer>
  )
}
