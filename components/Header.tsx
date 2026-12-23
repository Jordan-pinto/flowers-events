'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const LIENS = [
  { href: '/', label: 'ACCUEIL' },
  { href: '/#formules', label: 'FORMULES' },
  { href: '/carte', label: 'NOTRE CARTE' },
  { href: '/#faq', label: 'QUESTIONS' },
  { href: '/contact', label: 'NOUS CONTACTER' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  // Échap referme le menu mobile.
  useEffect(() => {
    if (!isOpen) return
    const fermer = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', fermer)
    return () => window.removeEventListener('keydown', fermer)
  }, [isOpen])

  return (
    <header className="fixed w-full top-0 z-50 bg-charcoal/90 backdrop-blur-md border-b border-gray-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col items-start group" aria-label="Flowers Events, retour à l'accueil">
          <span className="font-serif text-2xl md:text-3xl text-offwhite tracking-widest uppercase group-hover:text-gold transition duration-300">
            FLOWERS EVENTS
          </span>
          <span className="text-gold text-[10px] md:text-xs font-light tracking-[0.2em] uppercase mt-0.5 opacity-90">
            Le bar vient à vous
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
          {LIENS.map(l => (
            <Link key={l.href} href={l.href} className="text-sm tracking-widest hover:text-gold transition">{l.label}</Link>
          ))}
          <Link href="/contact" className="bg-gold text-charcoal px-6 py-2 text-sm font-bold tracking-widest hover:bg-offwhite transition">
            RÉSERVER
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden text-gold p-2 -mr-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="menu-mobile"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {isOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
        </button>
      </div>

      {isOpen && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="md:hidden absolute top-20 left-0 w-full bg-charcoal border-b border-gray-900 flex flex-col items-center py-8 gap-6 shadow-2xl">
          {LIENS.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setIsOpen(false)} className="tracking-widest hover:text-gold transition">{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  )
}
