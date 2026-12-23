// Schéma de la demande de devis : le même sert au formulaire (navigateur) et au Worker (serveur).
import * as z from 'zod'

export const FORMULES = ['Essentiel', 'Signature', 'Expérience', 'Personnalisée'] as const
export const TYPES = ['Mariage', 'Anniversaire', 'Soirée privée', "Événement d'entreprise", 'Autre'] as const
export const SOFTS = [
  '50 softs - Individuel', '50 softs - À la verse',
  '80 softs - Individuel', '80 softs - À la verse',
  '120 softs - Individuel', '120 softs - À la verse',
] as const
export const BIERES = [
  '2 fûts - Avec service', '4 fûts - Avec service', '6 fûts - Avec service', '8 fûts - Avec service',
  '2 fûts - Sans service', '4 fûts - Sans service', '6 fûts - Sans service', '8 fûts - Sans service',
  '10 fûts - Sans service', 'Plus de 10 fûts - Sans service',
] as const

// Une ligne de texte : pas de retour à la ligne (il finirait dans l'objet du mail).
const ligne = (min: number, max: number, message: string) =>
  z.string().trim().min(min, message).max(max, 'Ce champ est trop long').regex(/^[^\r\n]*$/, 'Une seule ligne')

const optionnel = <T extends readonly [string, ...string[]]>(valeurs: T) =>
  z.union([z.enum(valeurs), z.literal('')]).optional()

export const demandeSchema = z.object({
  statut: z.enum(['Particulier', 'Professionnel'], { errorMap: () => ({ message: 'Veuillez préciser votre statut' }) }),
  prenom: ligne(2, 60, 'Le prénom est requis'),
  nom: ligne(2, 60, 'Le nom est requis'),
  email: z.string().trim().max(120).email('Veuillez entrer une adresse e-mail valide'),
  telephone: z.string().trim().regex(/^\+?[0-9 .()-]{10,20}$/, 'Veuillez entrer un numéro de téléphone valide'),
  typeEvenement: z.enum(TYPES, { errorMap: () => ({ message: "Veuillez sélectionner un type d'événement" }) }),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'La date est requise'),
  adresse: ligne(5, 200, "L'adresse de l'événement est requise"),
  formule: z.enum(FORMULES, { errorMap: () => ({ message: 'Veuillez sélectionner une formule principale' }) }),
  optionSoft: optionnel(SOFTS),
  optionBiere: optionnel(BIERES),
  commentaires: z.string().max(3000, 'Le message est trop long (3 000 caractères au plus)').optional(),
  // Champ piège, invisible : un humain le laisse vide.
  site: z.string().max(500).optional(),
})

export type Demande = z.infer<typeof demandeSchema>
