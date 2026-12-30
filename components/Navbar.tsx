'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Mark from './Mark'

const LINKS = [
  { label: 'Sur mesure', href: '/sur-mesure' },
  { label: 'Produits', href: '/products' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const onField = pathname === '/' || pathname === '/contact' || pathname === '/sur-mesure'

  return (
    <header className={onField ? 'header on-field' : 'header'}>
      <Link href="/" className="brand" aria-label="Subleet, accueil">
        <Mark />
        Subleet
      </Link>
      <nav aria-label="Navigation principale">
        {LINKS.map(link => (
          <Link key={link.href} href={link.href} aria-current={pathname.startsWith(link.href) ? 'page' : undefined}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
