# Site NGOCK

Site vitrine et calcul de devis pour les parements muraux en pierre naturelle de Pouma.
React, Vite et React Router. Pas de serveur, pas de base de données, pas de paiement en ligne.

## Lancer le site

Il faut Node.js 22 (22.12 ou plus récent).

```bash
npm install
```

```bash
npm run dev
```

`npm test` vérifie les calculs du devis. `npm run build` crée la version finale dans `dist/`.

## Ce qu'il faut remplir avant la mise en ligne

Une valeur vide n'est jamais inventée : le site la masque ou affiche « Sur devis » ou « Personnalisable ».

| À changer | Fichier |
| --- | --- |
| Numéro WhatsApp, téléphone, e-mail, adresse, réseaux sociaux, vidéo | `src/data/site.js` |
| Prix au m², marge de découpe, livraison, frais de traitement | `src/data/pricing.js` |
| Couleurs, textures et découpes | `src/data/stones.js` |
| Produits : nom, référence, dimensions, épaisseur, photos | `src/data/products.js` |
| Applications | `src/data/applications.js` |
| Galerie et vrais chantiers (avant / après) | `src/data/gallery.js` |
| Titre et description de chaque page (Google, partage) | `src/data/seo.js` |
| Couleurs du site et polices (charte) | début de `src/styles/index.css` |

### WhatsApp

Dans `src/data/site.js`, chiffres uniquement, indicatif compris :

```js
WHATSAPP_NUMBER: '2376XXXXXXXX',
```

### Prix

Un prix correspond à une couleur, une texture et une découpe. Dans `src/data/pricing.js` :

```js
pricePerM2: {
  'ocre|eclatee|lamelles': 0, // remplacer 0 par le vrai prix en FCFA
},
```

Une combinaison absente affiche « Sur devis ».

### Photos

Les photos sont dans `public/images/`, au format WebP, 1200 px de large au maximum.

- `photos/` : photos des produits.
- `pierres/` : une pierre par couleur (vignettes).
- `murs/` : un mur par couleur et par découpe, ex. `ocre-lamelles.webp`. Ce sont des montages faits
  à partir de vraies pierres découpées dans vos photos. Pour les remplacer, gardez le même nom de fichier.

### Vidéo

Déposer le fichier dans `public/videos/`, puis écrire `heroVideo: 'videos/presentation.mp4'` dans `src/data/site.js`.
Le bouton « Voir la vidéo » apparaît alors sur l'accueil.

## Mettre en ligne sur Vercel

Importer le projet : `vercel.json` règle tout, y compris les adresses de pages.
Variable facultative : `VITE_SITE_URL`, l'adresse publique (ex. `https://exemple.com`), pour le plan du site
et l'image affichée quand on partage le lien. Sans elle, l'adresse de production Vercel est utilisée.

## Bibliothèques

`react`, `react-dom`, `react-router-dom` (pages), `lucide-react` (icônes),
`@fontsource/marcellus` et `@fontsource-variable/hanken-grotesk` (polices hébergées avec le site).

## Référencement (SEO)

- Les titres et descriptions de chaque page sont dans `src/data/seo.js`. Titre : environ 60 caractères. Description : 120 à 155 caractères.
- Après `npm run build`, `scripts/prerender.mjs` crée une page HTML par adresse, `sitemap.xml`, `robots.txt`, les balises de partage et les données structurées.
- **Avant la mise en ligne**, renseignez l'adresse publique du site dans la variable `VITE_SITE_URL` (Vercel > Settings > Environment Variables), par exemple `https://www.ngock.com`, sans « / » final. Sans elle, le plan du site et les adresses canoniques ne sont pas créés.
- Ensuite, déclarez `https://votre-site/sitemap.xml` dans Google Search Console.
# Ngock_pouma
