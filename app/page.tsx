import type { Metadata } from 'next'
import Link from 'next/link'
import Accueil from '../components/Accueil'
import { SITE } from '../lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

// Réponses tirées des informations déjà publiées sur le site (formules, options, déplacement).
const FAQ: { q: string; r: React.ReactNode; texte: string }[] = [
  {
    q: 'Dans quelle zone intervenez-vous ?',
    texte: "À Lyon et dans toute la région Auvergne-Rhône-Alpes. Des frais de déplacement s'appliquent à partir de 20 km : 80 € de 20 à 40 km, 120 € de 40 à 60 km, sur devis au-delà.",
    r: <>À Lyon et dans toute la région Auvergne-Rhône-Alpes. Des frais de déplacement s&apos;appliquent à partir de 20 km : 80 € de 20 à 40 km, 120 € de 40 à 60 km, sur devis au-delà.</>,
  },
  {
    q: "Qu'est-ce qui est compris dans une formule ?",
    texte: "Tout : le barman professionnel, les alcools et ingrédients, les glaçons et garnitures, le matériel de bar, l'installation et le rangement. Vous n'avez rien à prévoir.",
    r: <>Tout : le barman professionnel, les alcools et ingrédients, les glaçons et garnitures, le matériel de bar, l&apos;installation et le rangement. Vous n&apos;avez rien à prévoir.</>,
  },
  {
    q: 'Quelle formule choisir ?',
    texte: "Essentiel (50 cocktails, 590 €) convient aux événements en petit comité, Signature (100 cocktails, 990 €) aux soirées et anniversaires, Expérience (150 cocktails, 1 350 €) aux mariages et grandes soirées. Pour un besoin différent, nous préparons un devis sur mesure.",
    r: <>
      <strong className="text-offwhite font-normal">Essentiel</strong> (50 cocktails, 590 €) convient aux événements en petit comité,{' '}
      <strong className="text-offwhite font-normal">Signature</strong> (100 cocktails, 990 €) aux soirées et anniversaires,{' '}
      <strong className="text-offwhite font-normal">Expérience</strong> (150 cocktails, 1 350 €) aux mariages et grandes soirées.
      Pour un besoin différent, nous préparons un devis sur mesure.
    </>,
  },
  {
    q: 'Les prix sont-ils TTC ?',
    texte: 'Les prix affichés sont TTC pour les particuliers et HT pour les professionnels.',
    r: <>Les prix affichés sont TTC pour les particuliers et HT pour les professionnels.</>,
  },
  {
    q: 'Proposez-vous des boissons sans alcool et de la bière ?',
    texte: "Oui. Les formules softs vont de 50 à 120 softs, en individuel ou à la verse. Pour la bière, nous livrons de 2 à 10 fûts de pression, avec les tireuses et le CO₂, avec ou sans service.",
    r: <>Oui. Les formules softs vont de 50 à 120 softs, en individuel ou à la verse. Pour la bière, nous livrons de 2 à 10 fûts de pression, avec les tireuses et le CO₂, avec ou sans service. Tous les tarifs sont dans les <Link href="#formules" className="text-gold underline underline-offset-4">options et suppléments</Link>.</>,
  },
  {
    q: "Peut-on goûter les cocktails avant l'événement ?",
    texte: "Oui, au Flower's, notre bar de la Croix-Rousse à Lyon. C'est l'occasion de découvrir la carte et de composer ensemble le menu de votre soirée.",
    r: <>Oui, au <a href={SITE.bar} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4">Flower&apos;s</a>, notre bar de la Croix-Rousse à Lyon. C&apos;est l&apos;occasion de découvrir la <Link href="/carte" className="text-gold underline underline-offset-4">carte</Link> et de composer ensemble le menu de votre soirée.</>,
  },
  {
    q: 'Comment réserver ?',
    texte: "Remplissez le formulaire de contact avec la date, le lieu et la formule qui vous intéresse. Nous revenons vers vous rapidement pour confirmer la disponibilité et vous envoyer le devis.",
    r: <>Remplissez le <Link href="/contact" className="text-gold underline underline-offset-4">formulaire de contact</Link> avec la date, le lieu et la formule qui vous intéresse. Nous revenons vers vous rapidement pour confirmer la disponibilité et vous envoyer le devis.</>,
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.texte } })),
}

export default function Page() {
  return (
    <Accueil>
      <section id="faq" className="py-24 px-6 bg-darkgreen scroll-mt-20" aria-labelledby="faq-titre">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <div className="max-w-3xl mx-auto">
          <h2 id="faq-titre" className="font-serif text-3xl md:text-5xl text-gold text-center mb-12">VOS QUESTIONS</h2>
          <div className="divide-y divide-gold/20 border-y border-gold/20">
            {FAQ.map(f => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold text-offwhite hover:text-gold transition [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-gold text-2xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-4 text-gray-300 font-light leading-relaxed">{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </Accueil>
  )
}
