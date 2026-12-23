import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Mouvement from '../components/Mouvement'
import ReserverMobile from '../components/ReserverMobile'
import { SITE, FORMULES_PRIX } from '../lib/site'

// next/font télécharge les polices au build : elles sont servies par le site, sans appel à Google.
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })
const lato = Lato({ weight: ['300', '400', '700'], subsets: ['latin'], variable: '--font-lato', display: 'swap' })

const description =
  "Bar à cocktails éphémère et barman événementiel à Lyon et en Auvergne-Rhône-Alpes : mariages, anniversaires, soirées privées et événements d'entreprise. Formules dès 590 €."

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Flowers Events | Bar à cocktails éphémère et barman à Lyon',
    template: '%s | Flowers Events',
  },
  description,
  openGraph: {
    title: 'Flowers Events | Le bar à cocktails qui vient à vous',
    description: 'Un bar à cocktails éphémère, un barman professionnel et tout le matériel, directement sur le lieu de votre événement, à Lyon et alentour.',
    url: '/',
    siteName: 'Flowers Events',
    images: [{ url: '/og-image.jpeg', width: 1200, height: 628, alt: 'Flowers Events, bar à cocktails éphémère à Lyon' }],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#121212',
  colorScheme: 'dark',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE.url}/#entreprise`,
  name: SITE.nom,
  description,
  url: SITE.url,
  image: `${SITE.url}/og-image.jpeg`,
  email: SITE.email,
  telephone: SITE.telephoneIntl,
  priceRange: '590 € – 1 350 €',
  areaServed: [
    { '@type': 'City', name: 'Lyon' },
    { '@type': 'AdministrativeArea', name: 'Auvergne-Rhône-Alpes' },
  ],
  sameAs: [SITE.instagram, SITE.facebook],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Formules bar à cocktails',
    itemListElement: FORMULES_PRIX.map(f => ({
      '@type': 'Offer',
      name: `Formule ${f.nom} : ${f.cocktails} cocktails`,
      price: f.prix,
      priceCurrency: 'EUR',
      url: `${SITE.url}/#formules`,
    })),
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body className={`${playfair.variable} ${lato.variable} font-sans bg-charcoal text-offwhite antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-gold focus:text-charcoal focus:px-4 focus:py-2">
          Aller au contenu
        </a>
        <Mouvement>
          <Header />
          <main id="contenu" className="min-h-screen pb-20 md:pb-0">{children}</main>
          <Footer />
          <ReserverMobile />
        </Mouvement>
      </body>
    </html>
  )
}
