import Link from 'next/link'
import { SITE } from '../lib/site'

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-gray-900 pt-16 pb-8 px-6 text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center mb-8">
          <span className="font-serif text-3xl text-offwhite tracking-widest uppercase">FLOWERS EVENTS</span>
          <span className="text-gold text-xs font-light tracking-[0.2em] uppercase mt-2">Le bar vient à vous</span>
        </div>

        <p className="text-gray-300 text-sm font-light mb-8">
          Bar à cocktails éphémère à Lyon et en Auvergne-Rhône-Alpes
          <br />
          <a href={`mailto:${SITE.email}`} className="text-gold hover:text-offwhite transition">{SITE.email}</a>
        </p>

        <div className="flex items-center gap-8 mb-12">
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gold transition duration-300" aria-label="Instagram de Flowers Events (nouvel onglet)">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gold transition duration-300" aria-label="Page Facebook de Flowers Events (nouvel onglet)">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
            </svg>
          </a>
        </div>

        <div className="mb-16">
          <p className="text-gray-300 text-sm font-light mb-4">Découvrez également notre établissement :</p>
          <a
            href={SITE.bar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-gray-800 px-8 py-4 hover:border-gold group transition duration-300 bg-charcoal shadow-sm"
          >
            <span className="font-serif text-lg text-offwhite group-hover:text-gold transition duration-300 tracking-widest">FLOWER&apos;S BAR</span>
            <span className="sr-only">(nouvel onglet)</span>
            <svg className="w-4 h-4 text-gray-400 group-hover:text-gold transition duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-xs text-gray-400 font-light border-t border-gray-800/50 w-full pt-8">
          <span>© {new Date().getFullYear()} FLOWERS EVENTS. Tous droits réservés.</span>
          <div className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-gold transition">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-gold transition">Politique de confidentialité</Link>
          </div>
        </div>
        <p className="mt-4 text-xs text-gray-400 font-light">L&apos;abus d&apos;alcool est dangereux pour la santé, à consommer avec modération.</p>

        <p className="mt-6 text-xs text-gray-400 font-light">
          Site imaginé et créé par
          <a
            href="https://www.instagram.com/jo.digitalweb/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-gold/50 px-3 py-1 font-bold text-offwhite transition duration-300 hover:border-gold hover:bg-gold hover:text-charcoal"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            @jo.digitalweb
          </a>
        </p>
      </div>
    </footer>
  )
}
