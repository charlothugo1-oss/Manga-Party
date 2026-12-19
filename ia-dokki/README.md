# Dokki en vraie IA (optionnel)

Sans ce dossier, Dokki marche déjà : il répond tout seul à partir des règles, modes et badges de l'appli, gratuitement et même sans internet.
Ce petit serveur lui donne en plus un vrai cerveau (Claude), pour comprendre les questions tournées n'importe comment et répondre avec plus de naturel.

## Pourquoi un serveur ?

Le site est sur GitHub Pages : tout le monde peut lire son code. Une clé Claude mise dans `index.html` serait volée en quelques minutes.
La clé reste donc sur ce petit serveur (Cloudflare Workers, offre gratuite : 100 000 appels par jour), qui est le seul à parler à Claude.

## Ce qu'il faut créer (une fois, ~15 minutes)

1. Un compte sur https://platform.claude.com (la Console Claude), ajouter un moyen de paiement et quelques euros de crédit, puis créer une clé API.
   Dans « Limits », mettre une limite de dépense mensuelle (par exemple 5 $) : impossible d'avoir une mauvaise surprise.
2. Un compte gratuit sur https://dash.cloudflare.com.
3. Sur un ordinateur avec Node.js, dans ce dossier :
   ```
   npm install
   npx wrangler login
   npx wrangler secret put ANTHROPIC_API_KEY     (coller la clé)
   npx wrangler deploy
   ```
   Wrangler affiche une adresse du type `https://ia-dokki.xxx.workers.dev`.
4. Dans `index.html`, mettre cette adresse dans `const DOKKI_IA=''`, puis publier.

## Combien ça coûte ?

Une question = environ 1 500 jetons envoyés à Claude et 300 reçus (un jeton ≈ trois quarts de mot).

| Modèle (`MODELE` dans wrangler.toml) | Prix par question | 1 000 questions |
|---|---|---|
| `claude-opus-5-5` (le plus malin) | ~1 centime | ~10 $ |
| `claude-haiku-5-5` (rapide, bien assez pour une FAQ) | ~0,03 centime | ~0,30 $ |

Cloudflare reste gratuit. Si le crédit est épuisé ou le serveur en panne, Dokki revient tout seul à ses réponses intégrées.

## Sécurité

- Seul le site `https://charlothugo1-oss.github.io` peut l'appeler (`ORIGINE`).
- 8 questions par minute et par appareil au maximum (`[[ratelimits]]`).
- Questions limitées à 300 caractères, réponses courtes.
