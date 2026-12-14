# BODA — بوظة · Site vitrine (Essaouira)

Site vitrine trilingue (FR / EN / AR) pour **BODA**, marchand de glaces soft
serve, toppings, créations sur mesure et bubble tea à Essaouira.
Next.js (App Router) · React 19 · Tailwind CSS v4 · TypeScript.

## Pages

| Route             | Contenu                                                        |
| ----------------- | -------------------------------------------------------------- |
| `/`               | Accueil : hero, découverte produits, atelier, réseaux sociaux   |
| `/menu`           | La carte : glaces, toppings, sauces, bubble tea                 |
| `/ta-creation`    | Atelier « 1 glace + 2 toppings + 1 sauce » avec panier persistant |
| `/notre-univers`  | Concept, coulisses, identité et esprit Essaouira                |
| `/nous-trouver`  | Adresse, horaires, carte stylisée, itinéraire, FAQ              |

## Développement local

```bash
npm install
npm run dev        # http://localhost:3000
```

Scripts : `dev`, `build` (build de production avec vérification TypeScript),
`start` (serve le build), `lint` (ESLint via `next lint`).

Aucune clé n'est nécessaire pour développer : les variables ci-dessous sont
optionnelles.

## Variables d'environnement

Voir [.env.example](.env.example) :

- `NEXT_PUBLIC_SITE_URL` — URL canonique publique (metadataBase, sitemap,
  robots, canonicals). À définir en production.
- `NEXT_PUBLIC_GA_ID` — ID GA4 optionnel. Sans cette variable, aucune balise
  tierce n'est chargée ; les événements de `lib/analytics.ts` restent locaux.

## Déploiement sur Vercel

1. Pousser ce dossier dans un dépôt Git (GitHub / GitLab / Bitbucket) — le
   dossier `design/` contient les maquettes sources et peut être exclu du
   dépôt si souhaité.
2. Sur <https://vercel.com/new>, importer le dépôt. Vercel détecte Next.js :
   - Build Command : `npm run build` (défaut)
   - Output Directory : `.next` (défaut)
   - Install Command : `npm install` (défaut)
3. Environment Variables (Production + Preview) :
   - `NEXT_PUBLIC_SITE_URL` = `https://<ton-domaine>` (domaine final ou URL
     Vercel).
   - `NEXT_PUBLIC_GA_ID` = ID GA4, uniquement si les statistiques sont voulues.
4. Déployer, puis attacher le domaine personnalisé dans
   Settings > Domains si besoin.

Le build est 100 % statique (5 routes prérendues), sans base de données ni
API externe : il fonctionne sur le plan gratuit Vercel.

## Mettre à jour le contenu métier

| Quoi                          | Où                                                        |
| ----------------------------- | --------------------------------------------------------- |
| Textes et traductions         | `lib/copy.ts` (FR / EN / AR par page)                     |
| Produits, toppings, sauces    | `lib/boda-data.ts`                                        |
| Adresse, horaires, Instagram  | `lib/boda-data.ts` (`BODA_LOCATION`) — pensez aussi au JSON-LD dans `app/layout.tsx` |
| Avis clients (social proof)   | `lib/social.ts` (`REVIEWS`) — uniquement des avis réels et autorisés |
| Images                        | `public/images/` (noms référencés dans `lib/boda-data.ts`) |
| Schéma SEO LocalBusiness      | `structuredData` dans `app/layout.tsx`                    |
| Plan du site / robots         | `lib/site.ts` (`SITE_ROUTES`), `app/sitemap.ts`, `app/robots.ts` |

## Notes d'accessibilité et qualité

- Lien d'évitement « Aller au contenu », focus clavier visible, libellés ARIA
  complets, contrastes du thème vérifiés sur fonds clairs et navy.
- Animations désactivées via `prefers-reduced-motion` (marquee, tilt, lift).
- Images servis via `next/image` (AVIF/WebP) avec squelette de chargement et
  repli visuel en cas d'erreur.
