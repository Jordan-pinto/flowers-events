import type { Metadata } from 'next'
import Link from 'next/link'
import { PageLegale, Section, Fiche } from '../../components/PageLegale'
import { SITE } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales du site Flowers Events : éditeur, hébergeur, propriété intellectuelle.',
  alternates: { canonical: '/mentions-legales' },
  robots: { index: false, follow: true },
}

export default function MentionsLegalesPage() {
  return (
    <PageLegale titre="Mentions légales" maj="23 décembre 2026">
      <Section titre="Éditeur du site">
        <Fiche
          lignes={[
            ['Activité', "Flowers Events, bar à cocktails éphémère et barman pour l'événementiel"],
            ['Société', "JOE'S, société par actions simplifiée (SAS)"],
            ['Capital social', '6 750,00 €'],
            ['Siège social', '63 rue de la Mairie, 01120 Thil'],
            ['Établissement', "Flower's, 165 boulevard de la Croix-Rousse, 69004 Lyon (SIRET 817 991 920 00031)"],
            ['RCS', '817 991 920 R.C.S. Bourg-en-Bresse'],
            ['Code NAF', '56.10A, restauration traditionnelle'],
            ['Téléphone', <a key="t" href={`tel:${SITE.telephoneIntl}`}>{SITE.telephone}</a>],
            ['E-mail', <a key="e" href={`mailto:${SITE.email}`}>{SITE.email}</a>],
            ['Responsable et directeur de la publication', 'Florian Vorbe, président'],
          ]}
        />
      </Section>

      <Section titre="Hébergement">
        <Fiche
          lignes={[
            ['Hébergeur', 'Cloudflare, Inc.'],
            ['Adresse', '101 Townsend Street, San Francisco, CA 94107, États-Unis'],
            ['Site', <a key="c" href="https://www.cloudflare.com" target="_blank" rel="noopener noreferrer">cloudflare.com</a>],
          ]}
        />
      </Section>

      <Section titre="Conception">
        <Fiche lignes={[['Conception et réalisation', 'Jordan Pinto']]} />
      </Section>

      <Section titre="Propriété intellectuelle">
        <p>
          Les textes, le logo, les illustrations, les photographies et le code de ce site sont protégés par le droit d&apos;auteur.
          Toute reproduction ou réutilisation, totale ou partielle, sans autorisation écrite de l&apos;éditeur est interdite.
        </p>
      </Section>

      <Section titre="Données personnelles">
        <p>
          Le site ne dépose aucun cookie et n&apos;utilise ni outil de mesure d&apos;audience, ni publicité. Les polices de caractères sont
          hébergées avec le site : aucune donnée n&apos;est envoyée à un service tiers lors de la visite.
        </p>
        <p>
          Les informations saisies dans le formulaire de contact servent uniquement à répondre à votre demande. Leur traitement est
          détaillé dans la <Link href="/confidentialite">politique de confidentialité</Link>.
        </p>
        <p>
          Les liens vers Instagram, Facebook et le site du Flower&apos;s mènent à des services tiers, soumis à leurs propres politiques
          de confidentialité.
        </p>
      </Section>

      <Section titre="Alcool">
        <p>
          L&apos;abus d&apos;alcool est dangereux pour la santé, à consommer avec modération. La vente d&apos;alcool aux mineurs est
          interdite : les prestations de Flowers Events s&apos;adressent à un public majeur.
        </p>
      </Section>
    </PageLegale>
  )
}
