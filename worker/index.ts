// Worker Cloudflare : sert le site statique (dossier out/) et reçoit le formulaire de contact.
// Le mail part par le SMTP de LWS (contact@flowersevents.fr), comme avant sur Netlify.
import { WorkerMailer } from 'worker-mailer'
import { demandeSchema, type Demande } from '../lib/demande'
// Généré par scripts/apres-build.mjs après next build : une politique par page.
import CSP from './csp.json'

const POLITIQUES = CSP as Record<string, string>

const SECURITE: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'X-Frame-Options': 'DENY',
}

interface Env {
  ASSETS: Fetcher
  LIMITE: RateLimit
  SMTP_HOST: string
  SMTP_PORT: string
  SMTP_USER: string
  SMTP_PASS: string
  EMAIL_DESTINATION: string
}

const json = (corps: object, status = 200) =>
  new Response(JSON.stringify(corps), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })

const texte = (d: Demande) => `NOUVELLE DEMANDE — FLOWERS EVENTS
------------------------------------------------

CLIENT
Statut : ${d.statut}
Nom : ${d.nom}
Prénom : ${d.prenom}
E-mail : ${d.email}
Téléphone : ${d.telephone}

ÉVÉNEMENT
Type : ${d.typeEvenement}
Date : ${d.date.split('-').reverse().join('/')}
Adresse : ${d.adresse}

FORMULES ET OPTIONS
Formule cocktails : ${d.formule}
Option softs : ${d.optionSoft || 'Aucune'}
Option bières : ${d.optionBiere || 'Aucune'}

COMMENTAIRES
${d.commentaires?.trim() || 'Aucun commentaire.'}

------------------------------------------------
Reçue le ${new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris' })}
Pour répondre au client, il suffit de répondre à ce mail.
`

async function contact(request: Request, env: Env): Promise<Response> {
  const origine = request.headers.get('origin')
  if (origine && new URL(origine).host !== new URL(request.url).host) return json({ error: 'Origine refusée' }, 403)
  if (!request.headers.get('content-type')?.includes('application/json')) return json({ error: 'Format invalide' }, 415)
  if (Number(request.headers.get('content-length') || 0) > 20_000) return json({ error: 'Demande trop longue' }, 413)

  const ip = request.headers.get('cf-connecting-ip') || 'inconnue'
  const { success } = await env.LIMITE.limit({ key: ip })
  if (!success) return json({ error: 'Trop de demandes, réessayez dans une minute.' }, 429)

  let brut: unknown
  try {
    brut = await request.json()
  } catch {
    return json({ error: 'Format invalide' }, 400)
  }
  const resultat = demandeSchema.safeParse(brut)
  if (!resultat.success) return json({ error: 'Champs invalides', champs: resultat.error.flatten().fieldErrors }, 400)
  const d = resultat.data
  if (d.site) return json({ success: true }) // champ piège rempli : un robot, on ne dit rien

  const mailer = await WorkerMailer.connect({
    host: env.SMTP_HOST,
    port: Number(env.SMTP_PORT),
    secure: Number(env.SMTP_PORT) === 465,
    credentials: { username: env.SMTP_USER, password: env.SMTP_PASS },
    authType: 'plain',
  })
  try {
    await mailer.send({
      from: { name: 'Site Flowers Events', email: env.SMTP_USER },
      to: env.EMAIL_DESTINATION,
      reply: { name: `${d.prenom} ${d.nom}`, email: d.email },
      subject: `Nouvelle demande — ${d.typeEvenement} — ${d.prenom} ${d.nom}`,
      text: texte(d),
    })
  } finally {
    await mailer.close()
  }
  return json({ success: true })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    // Une seule adresse : https://flowersevents.fr (sans www, toujours en https).
    if (url.hostname === 'www.flowersevents.fr' || (url.protocol === 'http:' && url.hostname === 'flowersevents.fr')) {
      url.hostname = 'flowersevents.fr'
      url.protocol = 'https:'
      return Response.redirect(url.toString(), 301)
    }
    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return json({ error: 'Méthode non autorisée' }, 405)
      try {
        return await contact(request, env)
      } catch (e) {
        console.error('Erreur formulaire', e instanceof Error ? e.message : e)
        return json({ error: 'Erreur serveur' }, 500)
      }
    }
    const reponse = await env.ASSETS.fetch(request)
    const copie = new Response(reponse.body, reponse)
    for (const [nom, valeur] of Object.entries(SECURITE)) copie.headers.set(nom, valeur)
    if (copie.headers.get('content-type')?.includes('text/html')) {
      const chemin = url.pathname.replace(/\/$/, '') || '/'
      copie.headers.set('Content-Security-Policy', POLITIQUES[chemin] ?? POLITIQUES['/404'])
    }
    // Fichiers de Next : leur nom change à chaque build, on peut les garder en cache un an.
    if (url.pathname.startsWith('/_next/static/')) {
      copie.headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    }
    // Adresse de test (workers.dev) : jamais indexée.
    if (url.hostname !== 'flowersevents.fr') copie.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return copie
  },
} satisfies ExportedHandler<Env>
