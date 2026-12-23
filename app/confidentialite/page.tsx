import type { Metadata } from 'next'
import { PageLegale, Section, Fiche } from '../../components/PageLegale'
import { SITE } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Comment Flowers Events traite les informations envoyées par le formulaire de contact, et vos droits.',
  alternates: { canonical: '/confidentialite' },
  robots: { index: false, follow: true },
}

export default function ConfidentialitePage() {
  return (
    <PageLegale titre="Politique de confidentialité" maj="23 décembre 2026">
      <Section titre="Responsable du traitement">
        <p>
          JOE&apos;S, SAS au capital de 6 750,00 €, 63 rue de la Mairie, 01120 Thil (817 991 920 R.C.S. Bourg-en-Bresse), pour son
          activité Flowers Events. Contact : <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </Section>

      <Section titre="Ce que nous collectons">
        <p>Le site ne collecte des données que si vous envoyez le formulaire de demande de devis :</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>votre statut (particulier ou professionnel), votre nom et votre prénom ;</li>
          <li>votre adresse e-mail et votre numéro de téléphone ;</li>
          <li>le type, la date et l&apos;adresse de l&apos;événement, les formules et options choisies, et votre message.</li>
        </ul>
        <p>
          La simple visite du site ne dépose aucun cookie et ne fait appel à aucun outil de mesure d&apos;audience ou de publicité.
          Comme tout hébergeur, Cloudflare traite des données techniques de connexion (adresse IP, navigateur, date et heure) pour
          acheminer les pages et protéger le site contre les abus, notamment pour limiter le nombre d&apos;envois du formulaire.
        </p>
      </Section>

      <Section titre="Pourquoi, et sur quelle base">
        <p>
          Ces informations servent à répondre à votre demande, à établir votre devis puis à organiser la prestation. Ce traitement
          repose sur les mesures précontractuelles prises à votre demande (article 6.1.b du RGPD). Elles ne sont jamais revendues,
          ni utilisées pour de la prospection sans votre accord.
        </p>
      </Section>

      <Section titre="Qui les reçoit">
        <p>Seule l&apos;équipe de Flowers Events lit vos demandes. Pour cela, elle s&apos;appuie sur des prestataires techniques :</p>
        <Fiche
          lignes={[
            ['Cloudflare, Inc.', "hébergement du site et transmission du formulaire (États-Unis)"],
            ['LWS (Ligne Web Services)', 'messagerie contact@flowersevents.fr (France)'],
            ['Google (Gmail)', 'consultation de la messagerie (Irlande et États-Unis)'],
          ]}
        />
        <p>
          Cloudflare et Google sont certifiés au Data Privacy Framework UE–États-Unis, qui encadre les transferts de données vers les
          États-Unis.
        </p>
      </Section>

      <Section titre="Combien de temps">
        <p>
          Les demandes sans suite sont supprimées 3 ans au plus après notre dernier échange. Si vous devenez client, les documents de
          la prestation (devis, factures) sont conservés pendant les durées imposées par la loi, soit 10 ans pour les pièces comptables.
        </p>
      </Section>

      <Section titre="Vos droits">
        <p>
          Vous pouvez accéder à vos données, les faire rectifier ou effacer, limiter leur traitement, vous y opposer ou les récupérer
          (portabilité). Écrivez-nous à <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : nous répondons dans un délai d&apos;un mois.
        </p>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (
          <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">cnil.fr</a>).
        </p>
      </Section>

      <Section titre="Sécurité">
        <p>
          Le site est servi uniquement en HTTPS. Le formulaire est vérifié côté serveur, protégé contre les envois automatisés, et vos
          informations ne sont stockées sur aucune base de données du site : elles sont seulement transmises par e-mail.
        </p>
      </Section>
    </PageLegale>
  )
}
