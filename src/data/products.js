// CATALOGUE. Pour ajouter un produit : copier un bloc et changer slug, cut et images.
// null = information non communiquée ; le site affiche « Personnalisable » ou « Sur devis » (voir ProductDetails.jsx).
export const products = [
  {
    slug: 'parement-rectangles',
    name: 'Parement en rectangles',
    cut: 'rectangles', // identifiant de découpe dans stones.js
    image: 'images/photos/mur-pierre.webp',
    alt: 'Mur habillé de pierres rectangulaires beiges, roses, ocre et grises',
    gallery: [{ src: 'images/photos/detail-rectangles.webp', alt: 'Pierres rectangulaires vues de près' }],
    summary: 'Des pièces rectangulaires posées en rangées, pour un mur régulier et chaleureux.',
    reference: null,
    dimensions: null,
    thickness: null,
    finish: null,
    availability: null,
    applications: ['Murs intérieurs', 'Façades', 'Clôtures', 'Murets'],
  },
  {
    slug: 'parement-lamelles',
    name: 'Parement en lamelles fines',
    cut: 'lamelles',
    image: 'images/photos/panneau-lamelles.webp',
    alt: 'Panneau de lamelles de pierre aux tons gris, beige et ocre',
    gallery: [{ src: 'images/photos/detail-lamelles.webp', alt: 'Lamelles de pierre vues de près' }],
    summary: 'De longues pièces étroites aux reliefs décalés, qui accrochent la lumière.',
    reference: null,
    dimensions: null,
    thickness: null,
    finish: null,
    availability: null,
    applications: ['Murs intérieurs', 'Façades', 'Clôtures', 'Murets'],
  },
];

export const findProduct = (slug) => products.find((p) => p.slug === slug);
