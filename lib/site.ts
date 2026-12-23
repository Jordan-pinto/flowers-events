// Coordonnées de Flowers Events : une seule source pour les pages, le pied de page et les données structurées.
export const SITE = {
  url: 'https://flowersevents.fr',
  nom: 'Flowers Events',
  email: 'contact@flowersevents.fr',
  telephone: '04 78 72 77 60',
  telephoneIntl: '+33478727760',
  instagram: 'https://www.instagram.com/flowersevents.lyon/',
  facebook: 'https://www.facebook.com/profile.php?id=61594252718740',
  bar: 'https://flowers-croix-rousse.fr/',
} as const

export const FORMULES_PRIX = [
  { id: 'essentiel', nom: 'Essentiel', cocktails: 50, prix: 590, duree: '2 heures (2 sessions de 1 h)', accroche: 'Une formule idéale pour les événements en petit comité.' },
  { id: 'signature', nom: 'Signature', cocktails: 100, prix: 990, duree: '3 heures (2 sessions de 1 h 30)', accroche: 'La formule incontournable pour vos soirées, anniversaires et événements.' },
  { id: 'experience', nom: 'Expérience', cocktails: 150, prix: 1350, duree: '4 heures (2 sessions de 2 h)', accroche: 'Pensée pour les mariages et grandes soirées.' },
] as const
