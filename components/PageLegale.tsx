import Link from 'next/link'

// Mise en page commune aux mentions légales et à la politique de confidentialité.
export function PageLegale({ titre, maj, children }: { titre: string; maj: string; children: React.ReactNode }) {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-charcoal">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-serif text-3xl md:text-5xl text-gold mb-6 uppercase tracking-widest">{titre}</h1>
          <p className="text-sm text-gray-400">Mise à jour : {maj}</p>
        </div>
        <div className="space-y-12 text-gray-300 font-light leading-relaxed [&_a]:text-gold [&_a:hover]:text-offwhite [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
        <div className="mt-20 text-center">
          <Link href="/" className="!no-underline text-gold hover:text-offwhite transition duration-300 text-sm tracking-widest uppercase pb-1 border-b border-gold/30 hover:border-offwhite">
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  )
}

export function Section({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-serif text-offwhite mb-4 uppercase tracking-wider">{titre}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

export function Fiche({ lignes }: { lignes: [string, React.ReactNode][] }) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-[13rem_1fr] gap-x-6 gap-y-2">
      {lignes.map(([t, d]) => (
        <div key={t} className="contents">
          <dt className="text-offwhite font-normal">{t}</dt>
          <dd className="text-gray-300 mb-2 sm:mb-0">{d}</dd>
        </div>
      ))}
    </dl>
  )
}
