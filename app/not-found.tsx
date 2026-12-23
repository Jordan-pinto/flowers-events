import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page introuvable',
  robots: { index: false, follow: true },
}

export default function PageIntrouvable() {
  return (
    <div className="pt-40 pb-24 px-6 min-h-[70vh] flex flex-col items-center justify-center text-center">
      <p className="text-gold font-serif text-7xl md:text-9xl mb-6" aria-hidden="true">404</p>
      <h1 className="font-serif text-3xl md:text-5xl text-offwhite mb-6">Ce verre est vide.</h1>
      <p className="text-gray-300 font-light max-w-xl mb-10">
        La page que vous cherchez n&apos;existe pas ou a changé d&apos;adresse. Nos formules, elles, sont toujours là.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/" className="bg-gold text-charcoal px-8 py-4 font-bold tracking-widest hover:bg-offwhite transition">
          RETOUR À L&apos;ACCUEIL
        </Link>
        <Link href="/contact" className="border border-gold text-gold px-8 py-4 font-bold tracking-widest hover:bg-gold/10 transition">
          PARLER DE MON ÉVÉNEMENT
        </Link>
      </div>
    </div>
  )
}
