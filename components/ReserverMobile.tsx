'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Bouton « Réserver » collé en bas de l'écran, sur mobile seulement (pas sur la page contact).
export default function ReserverMobile() {
  const chemin = usePathname()
  if (chemin?.startsWith('/contact')) return null
  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-charcoal/95 backdrop-blur-md border-t border-gold/30 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <Link
        href="/contact"
        className="block w-full bg-gold text-charcoal text-center py-3 font-bold tracking-widest hover:bg-offwhite transition"
      >
        RÉSERVER MA DATE
      </Link>
    </div>
  )
}
