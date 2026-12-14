# BODA — بوظة · Site officiel

Site vitrine une-page de **BODA**, glaces à l'italienne, toppings et bubble tea
au cœur de la médina d'Essaouira (29 Avenue de l'Istiqlal).

Conçu comme une boutique en ligne de quartier : une seule page, un parcours
direct — promesse, carte, composeur de coupe, avis, adresse — et des
coordonnées réelles cliquables (itinéraire, téléphone, WhatsApp).

## Identité

- **Ton** : ensoleillé, malin, tutoiement, clin d'œil darija (« و صافي »).
- **Palette** : crème, lilas et rose bonbon sur encre violette, touches ciel
  et or (définies dans `styles.css`, variables `:root`).
- **Typographies** : Fredoka (titres), DM Sans (texte), Lalezar (arabe).
- **Signature visuelle** : coupe de glace et toppings entièrement dessinés en
  SVG, motifs losanges maison, ombres franches « sticker ».

## Sections de la page

| Section              | Contenu                                                        |
| -------------------- | --------------------------------------------------------------- |
| En-tête              | Logo BODA/بوظة, navigation ancrée, bouton Itinéraire            |
| Accueil (hero)       | Promesse « Venu pour la plage, resté pour la بوظة », CTA, faits |
| Bandeau défilant     | Glace à l'italienne · Bubble tea · Toppings · Essaouira         |
| La carte             | Onglets Glaces / Toppings & sauces / Bubble tea, avec prix en DH |
| Compose ta coupe     | Composeur interactif SVG : base, sauce, 3 toppings, total en DH |
| Avis                 | Témoignages de clients                                          |
| Nous trouver         | Adresse, horaires, téléphone, itinéraire, WhatsApp, carte       |
| Pied de page         | Marque, lien Instagram, mention légale                          |

## Fonctionnalités

- **Composeur de coupe** : la coupe SVG se redessine en direct selon la base,
  la sauce et les toppings choisis ; le résumé et le prix total se mettent à
  jour ; le bouton « Je la veux ! » anime la coupe et invite à montrer
  l'écran au comptoir.
- **Carte à onglets** accessible (rôles ARIA `tablist`/`tab`, états
  `aria-selected`, panneaux masqués proprement).
- **Révélations au défilement** douces via `IntersectionObserver`, désactivées
  sans JavaScript (le contenu reste entièrement visible).
- **Navigation mobile** avec bouton dédié, état `aria-expanded`, fermeture au
  clic.
- **Contact réel** : téléphone, WhatsApp et lien d'itinéraire Google Maps
  fonctionnels.

## Structure du projet

```
index.html   Contenu, structure et sections de la page
styles.css   Thème, palette, typographies, mise en page, animations
script.js    Navigation, onglets, révélations, composeur de coupe et prix
```

Aucune dépendance, aucun outil de build : trois fichiers suffisent.

## Ouvrir le site

Double-cliquez sur `index.html`. Pour un rendu serveur identique à la mise en
ligne :

```bash
npx serve .
```

## Mettre à jour le contenu

| Quoi                                | Où                                                        |
| ----------------------------------- | --------------------------------------------------------- |
| Produits, prix, tags de la carte     | `index.html`, sections `#menu` (blocs `.item`)            |
| Options du composeur et son prix     | `index.html` (`chips`) et calcul dans `script.js` (`render`) |
| Avis clients                         | `index.html`, section `#avis`                              |
| Adresse, horaires, téléphone, liens  | `index.html`, section `#adresse` et en-tête               |
| Couleurs, rayons, ombres             | `styles.css`, bloc `:root`                                |
| Animations et révélations            | `styles.css` + `script.js`                                |

---

© BODA Essaouira — Glaces & Bubble Tea · 29 Avenue de l'Istiqlal, Médina,
Essaouira 44000.
