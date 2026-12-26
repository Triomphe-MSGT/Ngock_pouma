// INDEX DE RECHERCHE : construit à partir des données du site, rien à maintenir ici
// sauf la liste des pages ci-dessous.
import { products } from './products.js';
import { applications } from './applications.js';
import { colors } from './stones.js';
import { images, categories } from './library.js';

const pages = [
  ['Produits', '/produits', 'catalogue parement carreaux découpe rectangles lamelles'],
  ['Applications', '/applications', 'où poser la pierre mur intérieur façade clôture jardin hôtel commerce'],
  ['Bibliothèque d’images', '/bibliotheque', 'photos galerie images pierre'],
  ['Réalisations', '/realisations', 'galerie chantiers matières'],
  ['Professionnels et distributeurs', '/professionnels', 'gros architecte btp promoteur offre revendeur'],
  ['À propos', '/a-propos', 'NGOCK Pouma Cameroun histoire pierre'],
  ['Contact', '/contact', 'whatsapp e-mail question message téléphone'],
  ['Calculer mon devis', '/devis', 'devis estimation prix surface simulateur calcul'],
  ['Confidentialité et cookies', '/confidentialite', 'données vie privée cookies'],
];

const kind = { page: 'Page', produit: 'Produit', application: 'Application', couleur: 'Couleur', image: 'Image' };

export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const entries = [
  ...pages.map(([title, to, kw]) => ({ type: kind.page, title, to, text: kw })),
  ...products.map((p) => ({ type: kind.produit, title: p.name, to: `/produits/${p.slug}`, text: `${p.summary} ${p.applications.join(' ')}`, image: p.image })),
  ...applications.map((a) => ({ type: kind.application, title: a.title, to: '/applications', text: a.text, image: a.image })),
  ...colors.map((c) => ({ type: kind.couleur, title: `Pierre ${c.label.toLowerCase()}`, to: `/devis?couleur=${c.id}`, text: `couleur ${c.label}`, image: `images/murs/${c.id}.webp` })),
  ...images.map((i) => ({ type: kind.image, title: i.title, to: `/bibliotheque?categorie=${i.category}`, text: categories.find((c) => c.id === i.category)?.label ?? '', image: i.src })),
].map((e) => ({ ...e, haystack: norm(`${e.title} ${e.text}`) }));

/** Toutes les entrées contenant chaque mot de la requête ; titre d'abord. */
export function search(query) {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries
    .filter((e) => words.every((w) => e.haystack.includes(w)))
    .sort((a, b) => words.filter((w) => norm(b.title).includes(w)).length - words.filter((w) => norm(a.title).includes(w)).length);
}
