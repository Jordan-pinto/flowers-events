# Flowers Events : flowersevents.fr

Site du bar à cocktails éphémère Flowers Events (SAS JOE'S). Conception : Jordan Pinto.

- Next.js 16 en **export statique** (`out/`), Tailwind 4, framer-motion.
- Hébergé sur **Cloudflare Workers** (`wrangler.jsonc`), comme la maquette du Flower's Croix-Rousse.
- Le Worker (`worker/index.ts`) sert les pages, ajoute les en-têtes de sécurité et reçoit le formulaire
  (`POST /api/contact`). Le mail part par le SMTP de LWS vers `contact@flowersevents.fr`.
- Le schéma du formulaire (`lib/demande.ts`) sert à la fois au navigateur et au Worker.
- Coordonnées et formules : `lib/site.ts`.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Développement (le formulaire n'y fonctionne pas : l'API est dans le Worker) |
| `npm run build` | `next build`, puis `scripts/apres-build.mjs` (segments préchargés + CSP par page dans `worker/csp.json`) |
| `npm run preview` | Build + `wrangler dev` sur http://localhost:8787, avec le Worker (secrets factices dans `.dev.vars`) |
| `npm run deploy` | Build + mise en ligne sur Cloudflare |
| `npm run lint`, `npm run check:worker` | ESLint, types du Worker |

## Secrets (une seule fois)

Les identifiants SMTP ne sont jamais dans le dépôt. Sur Cloudflare, depuis ce dossier :

```sh
npx wrangler secret bulk .env.local
```

(`.env.local` contient `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_DESTINATION`.)

## Sécurité

- CSP stricte calculée au build : seuls les scripts en ligne générés par Next sont autorisés (empreintes sha256).
- HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`/`frame-ancestors`.
- Formulaire : validation côté serveur (zod), contrôle de l'origine, taille maximale, champ piège,
  5 envois par minute et par IP (limiteur Cloudflare `LIMITE`).
- Aucun cookie, aucune mesure d'audience : pas de bandeau nécessaire. Polices hébergées par le site (next/font).
- Sur toute autre adresse que `flowersevents.fr` (workers.dev), le Worker ajoute `X-Robots-Tag: noindex`.

## Passage de Netlify à Cloudflare

État au 23 décembre 2026 : DNS chez LWS (`ns17` à `ns20.lwsdns.com`), site sur Netlify
(`flowersevents.fr` → `75.2.60.5`, `www` → `eloquent-daffodil-b5fc56.netlify.app`), messagerie chez LWS
(MX `mail.flowersevents.fr` → `193.203.239.125`), relevée par Gmail.

1. **Secrets** puis `npm run deploy` : le site tourne sur l'adresse workers.dev. Tester le formulaire (le mail doit arriver dans Gmail).
2. **Cloudflare** → *Add a domain* → `flowersevents.fr`, offre Free. Cloudflare importe les enregistrements DNS.
3. **Vérifier l'import avant de toucher aux serveurs DNS** (sinon les mails sont perdus). Doivent exister, en **DNS only** (nuage gris) :
   - `MX flowersevents.fr → mail.flowersevents.fr` (priorité 10) ;
   - `A mail.flowersevents.fr → 193.203.239.125` (et les autres `A`/`CNAME` de LWS : `webmail`, `smtp`, `imap`, `pop`… s'ils existent dans la zone LWS) ;
   - `TXT flowersevents.fr` : `v=spf1 mx:flowersevents.fr a:mail.flowersevents.fr a:mailphp.lws-hosting.com -all` ;
   - `TXT dkim._domainkey.flowersevents.fr` : la clé DKIM de LWS, recopiée en entier ;
   - `TXT _dmarc.flowersevents.fr` : `v=DMARC1; p=quarantine;` ;
   - les `TXT` de validation (Google Search Console, Bing) s'il y en a.
   Le plus sûr : exporter la zone depuis l'espace LWS et la comparer ligne par ligne.
4. Supprimer les enregistrements qui visent Netlify (`A @ 75.2.60.5`, `CNAME www`).
5. Dans `wrangler.jsonc`, ajouter les domaines puis redéployer :
   ```jsonc
   "routes": [
     { "pattern": "flowersevents.fr", "custom_domain": true },
     { "pattern": "www.flowersevents.fr", "custom_domain": true }
   ]
   ```
   (le Worker redirige `www` vers `flowersevents.fr` en 301).
6. **LWS** → domaine → serveurs DNS : remplacer `ns17` à `ns20.lwsdns.com` par les deux serveurs donnés par Cloudflare.
   La messagerie reste chez LWS : seuls les serveurs DNS changent. Propagation : de quelques minutes à 24 h.
7. Quand Cloudflare affiche le domaine « Active » : tester `https://flowersevents.fr`, `http://`, `www`, le formulaire,
   et l'envoi/la réception d'un mail depuis Gmail.
8. Mettre `"workers_dev": false` dans `wrangler.jsonc` et redéployer. Supprimer le site sur Netlify.
9. Search Console : renvoyer le sitemap `https://flowersevents.fr/sitemap.xml`.
