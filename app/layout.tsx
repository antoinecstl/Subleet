import type { Metadata, Viewport } from 'next'
import { Schibsted_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

const SITE_URL = 'https://subleet.com'
const TITLE = 'Subleet : logiciels, agents IA et outils métier'
const DESCRIPTION =
  'Subleet édite Fi-Hub, pour suivre son patrimoine, et HubAgent, des agents IA pour les opérations. Nous développons aussi des logiciels sur mesure.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s | Subleet' },
  description: DESCRIPTION,
  authors: [{ name: 'Subleet' }],
  creator: 'Subleet',
  openGraph: { type: 'website', locale: 'fr_FR', siteName: 'Subleet', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: '#4db4f2' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={sans.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
