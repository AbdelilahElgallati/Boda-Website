# BODA — بوظة · Site officiel

Site vitrine trilingue (français · anglais · arabe) de **BODA**, marchand de
glaces soft serve, toppings, créations sur mesure et bubble tea à Essaouira.

Le site reprend l'identité de la marque : palette turquoise / rose / mangue /
lavande / crème sur fond navy, typographies Bricolage Grotesque, Cairo (arabe)
et Plus Jakarta Sans, esthétique « sticker » avec ombres franches et animations
douces.

## Pages

| Route            | Contenu                                                             |
| ---------------- | -------------------------------------------------------------------- |
| `/`              | Accueil : hero éditorial, découverte des trois univers, atelier, réseaux |
| `/menu`          | La carte : glaces soft serve, toppings, sauces, bubble tea           |
| `/ta-creation`   | Atelier « 1 glace + 2 toppings + 1 sauce », avec panier mémorisé     |
| `/notre-univers` | Concept, coulisses, identité et esprit Essaouira                    |
| `/nous-trouver`  | Adresse, horaires, carte stylisée, itinéraire, FAQ                   |

## Fonctionnalités

- **Trilinguisme complet** (FR / EN / AR) avec bascule instantanée dans
  l'en-tête, mémorisée d'une visite à l'autre, et gestion de la direction RTL.
- **Atelier « Ta Création »** interactif : sélection 1 base + 2 toppings +
  1 sauce, résumé en direct, ticket « Commander au comptoir » et
  réinitialisation. La composition est conservée sur l'appareil du visiteur.
- **Accessibilité** : lien d'évitement vers le contenu, focus clavier visible,
  libellés ARIA sur tous les contrôles, contrastes vérifiés sur fonds clairs
  et navy, animations coupées via `prefers-reduced-motion`.
- **Performance** : images servies via Next Image (AVIF/WebP) avec
  squelette de chargement, repli visuel en cas d'image manquante, pages
  entièrement prérendues en statique.
- **SEO** : métadonnées par page, canonicals, sitemap.xml, robots.txt,
  favicon et données structurées LocalBusiness (adresse, horaires, Instagram).

## Stack technique

- Next.js (App Router) · React · TypeScript
- Tailwind CSS v4 (thème et utilitaires typographiques dans `app/globals.css`)
- Motion (animations du menu mobile)
- Lucide (icônes)

## Structure du projet

```
app/                  Pages et layouts des cinq routes, styles globaux
components/           Composants partagés (Badge, PageHero, SectionHeader,
                      en-tête, pied de page, images, preuve sociale…)
components/creation/  Atelier : état partagé, aperçu, étapes, résumé, ticket
lib/boda-data.ts      Produits, toppings, sauces, bubble teas, adresse/horaires
lib/copy.ts           Tous les textes et traductions (FR / EN / AR)
lib/social.ts         Avis clients (affichés dès qu'ils sont renseignés)
public/images/        Visuels du site
```

## Démarrer le projet

```bash
npm install
npm run dev        # développement sur http://localhost:3000
npm run build      # build de production (avec vérification TypeScript)
npm run start      # sert le build de production
npm run lint       # vérification ESLint
```

Aucune configuration n'est requise pour lancer ou modifier le site.

## Mettre à jour le contenu

| Quoi                            | Où                                                        |
| ------------------------------- | --------------------------------------------------------- |
| Textes et traductions           | `lib/copy.ts` (blocs FR / EN / AR par page)               |
| Produits, toppings, sauces      | `lib/boda-data.ts`                                        |
| Adresse, horaires, Instagram    | `lib/boda-data.ts` (`BODA_LOCATION`) — penser aussi au JSON-LD dans `app/layout.tsx` |
| Avis clients                    | `lib/social.ts` (`REVIEWS`) — uniquement des avis réels et autorisés |
| Visuels                         | `public/images/` (noms référencés dans `lib/boda-data.ts`) |
| Couleurs, tailles, animations   | `app/globals.css` (variables du thème)                    |

---

© BODA Essaouira — Glaces & Bubble Tea · 29 Avenue de l'Istiqlal, Essaouira.
