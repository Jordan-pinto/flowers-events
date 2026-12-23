'use client'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { demandeSchema, type Demande } from '../lib/demande'

const champ = 'w-full bg-transparent border border-gray-600 p-3 text-offwhite focus:border-gold focus-visible:outline-2 focus-visible:outline-gold outline-none transition aria-[invalid=true]:border-red-400'
const liste = champ.replace('bg-transparent', 'bg-charcoal')
const etiquette = 'block text-sm text-gray-300 mb-2'

// Lien « Choisir Signature » → /contact?formule=signature : la formule est présélectionnée.
const PARAM_FORMULE: Record<string, Demande['formule']> = { essentiel: 'Essentiel', signature: 'Signature', experience: 'Expérience' }

function Erreur({ id, message }: { id: string; message?: string }) {
  return message ? <p id={id} className="text-red-400 text-xs mt-1" role="alert">{message}</p> : null
}

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error' | 'limite'>('idle')
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<Demande>({
    resolver: zodResolver(demandeSchema),
  })
  const aujourdhui = new Date().toISOString().slice(0, 10)

  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get('formule')
    if (f && PARAM_FORMULE[f]) setValue('formule', PARAM_FORMULE[f])
  }, [setValue])

  const onSubmit = async (data: Demande) => {
    setStatus('loading')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.status === 429) return setStatus('limite')
      if (!response.ok) throw new Error(String(response.status))
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center p-12 border border-gold/30 bg-gold/5 rounded-sm" role="status">
        <h2 className="font-serif text-3xl text-gold mb-4">DEMANDE ENVOYÉE</h2>
        <p className="text-offwhite font-light">Merci pour votre confiance.<br />Nous reviendrons vers vous rapidement pour échanger sur votre événement.</p>
      </div>
    )
  }

  const aria = (nom: keyof Demande) => ({
    'aria-invalid': errors[nom] ? true : undefined,
    'aria-describedby': errors[nom] ? `${nom}-erreur` : undefined,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl mx-auto" noValidate>
      <p className="text-xs text-gray-400">Les champs marqués d&apos;un astérisque (*) sont obligatoires.</p>

      {/* Champ piège pour les robots : caché aux visiteurs et aux lecteurs d'écran. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="site">Ne pas remplir</label>
        <input id="site" type="text" tabIndex={-1} autoComplete="off" {...register('site')} />
      </div>

      <fieldset>
        <legend className={etiquette}>Vous êtes ? *</legend>
        <div className="flex gap-6">
          {(['Particulier', 'Professionnel'] as const).map(s => (
            <label key={s} className="flex items-center gap-2 text-offwhite cursor-pointer">
              <input type="radio" value={s} {...register('statut')} className="accent-gold w-4 h-4" {...aria('statut')} /> {s}
            </label>
          ))}
        </div>
        <Erreur id="statut-erreur" message={errors.statut?.message} />
      </fieldset>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="prenom" className={etiquette}>Prénom *</label>
          <input id="prenom" autoComplete="given-name" {...register('prenom')} className={champ} {...aria('prenom')} />
          <Erreur id="prenom-erreur" message={errors.prenom?.message} />
        </div>
        <div>
          <label htmlFor="nom" className={etiquette}>Nom *</label>
          <input id="nom" autoComplete="family-name" {...register('nom')} className={champ} {...aria('nom')} />
          <Erreur id="nom-erreur" message={errors.nom?.message} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className={etiquette}>Adresse e-mail *</label>
          <input id="email" type="email" autoComplete="email" {...register('email')} className={champ} {...aria('email')} />
          <Erreur id="email-erreur" message={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="telephone" className={etiquette}>Téléphone *</label>
          <input id="telephone" type="tel" autoComplete="tel" {...register('telephone')} className={champ} {...aria('telephone')} />
          <Erreur id="telephone-erreur" message={errors.telephone?.message} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="typeEvenement" className={etiquette}>Type d&apos;événement *</label>
          <select id="typeEvenement" {...register('typeEvenement')} className={liste} {...aria('typeEvenement')}>
            <option value="">Sélectionner…</option>
            <option value="Mariage">Mariage</option>
            <option value="Anniversaire">Anniversaire</option>
            <option value="Soirée privée">Soirée privée</option>
            <option value="Événement d'entreprise">Événement d&apos;entreprise</option>
            <option value="Autre">Autre</option>
          </select>
          <Erreur id="typeEvenement-erreur" message={errors.typeEvenement?.message} />
        </div>
        <div>
          <label htmlFor="date" className={etiquette}>Date *</label>
          <input id="date" type="date" min={aujourdhui} {...register('date')} className={`${champ} [color-scheme:dark]`} {...aria('date')} />
          <Erreur id="date-erreur" message={errors.date?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="adresse" className={etiquette}>Adresse complète de l&apos;événement *</label>
        <input id="adresse" type="text" autoComplete="street-address" {...register('adresse')} placeholder="Au minimum le code postal et la ville" className={`${champ} placeholder:text-gray-500`} {...aria('adresse')} />
        <Erreur id="adresse-erreur" message={errors.adresse?.message} />
      </div>

      <div className="border-t border-b border-gray-800 py-6 my-6 space-y-6">
        <div>
          <label htmlFor="formule" className="block text-sm text-gold font-bold mb-2">Formule principale (cocktails) *</label>
          <select id="formule" {...register('formule')} className={liste.replace('border-gray-600', 'border-gold/50')} {...aria('formule')}>
            <option value="">Sélectionner…</option>
            <option value="Essentiel">Essentiel — 50 cocktails — 590 €</option>
            <option value="Signature">Signature — 100 cocktails — 990 €</option>
            <option value="Expérience">Expérience — 150 cocktails — 1 350 €</option>
            <option value="Personnalisée">Je souhaite une formule personnalisée</option>
          </select>
          <Erreur id="formule-erreur" message={errors.formule?.message} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="optionSoft" className={etiquette}>Option softs (facultatif)</label>
            <select id="optionSoft" {...register('optionSoft')} className={liste}>
              <option value="">Aucune option soft</option>
              <option value="50 softs - Individuel">50 softs, individuel (200 €)</option>
              <option value="50 softs - À la verse">50 softs, à la verse (150 €)</option>
              <option value="80 softs - Individuel">80 softs, individuel (280 €)</option>
              <option value="80 softs - À la verse">80 softs, à la verse (220 €)</option>
              <option value="120 softs - Individuel">120 softs, individuel (380 €)</option>
              <option value="120 softs - À la verse">120 softs, à la verse (300 €)</option>
            </select>
          </div>
          <div>
            <label htmlFor="optionBiere" className={etiquette}>Option bières (facultatif)</label>
            <select id="optionBiere" {...register('optionBiere')} className={liste}>
              <option value="">Aucune option bière</option>
              <optgroup label="Avec service barman">
                <option value="2 fûts - Avec service">2 fûts (dès 660 €)</option>
                <option value="4 fûts - Avec service">4 fûts (dès 1 200 €)</option>
                <option value="6 fûts - Avec service">6 fûts (dès 1 690 €)</option>
                <option value="8 fûts - Avec service">8 fûts (dès 2 110 €)</option>
              </optgroup>
              <optgroup label="Sans service (mise à disposition)">
                <option value="2 fûts - Sans service">2 fûts / 60 L (360 €)</option>
                <option value="4 fûts - Sans service">4 fûts / 120 L (696 €)</option>
                <option value="6 fûts - Sans service">6 fûts / 180 L (1 008 €)</option>
                <option value="8 fûts - Sans service">8 fûts / 240 L (1 296 €)</option>
                <option value="10 fûts - Sans service">10 fûts / 300 L (1 560 €)</option>
                <option value="Plus de 10 fûts - Sans service">Plus de 10 fûts (sur devis)</option>
              </optgroup>
            </select>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="commentaires" className={etiquette}>Commentaires (horaires, nombre d&apos;invités, détails…)</label>
        <textarea id="commentaires" {...register('commentaires')} rows={4} maxLength={3000} className={`${champ} resize-none`} {...aria('commentaires')}></textarea>
        <Erreur id="commentaires-erreur" message={errors.commentaires?.message} />
      </div>

      {status === 'error' && (
        <p className="text-red-400 text-sm text-center" role="alert">
          L&apos;envoi n&apos;a pas abouti. Réessayez, ou écrivez-nous à <a href="mailto:contact@flowersevents.fr" className="underline">contact@flowersevents.fr</a>.
        </p>
      )}
      {status === 'limite' && (
        <p className="text-red-400 text-sm text-center" role="alert">Trop de demandes envoyées à la suite. Réessayez dans une minute.</p>
      )}

      <button type="submit" disabled={status === 'loading'} className="w-full bg-gold text-charcoal py-4 font-bold tracking-widest hover:bg-offwhite transition disabled:opacity-50 mt-4">
        {status === 'loading' ? 'ENVOI EN COURS…' : 'ENVOYER MA DEMANDE'}
      </button>

      <p className="text-xs text-gray-400 font-light leading-relaxed">
        Vos informations sont envoyées par e-mail à Flowers Events (SAS JOE&apos;S), uniquement pour répondre à votre demande et préparer votre devis.
        Elles sont conservées 3 ans au plus après notre dernier échange. Vous pouvez y accéder, les faire corriger ou supprimer en écrivant à{' '}
        <a href="mailto:contact@flowersevents.fr" className="underline hover:text-gold">contact@flowersevents.fr</a>. En savoir plus :{' '}
        <Link href="/confidentialite" className="underline hover:text-gold">politique de confidentialité</Link>.
      </p>
    </form>
  )
}
