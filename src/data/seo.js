// RÉFÉRENCEMENT : titre et description de chaque page, au même endroit.
// Titre : 60 caractères environ. Description : 120 à 155 caractères, avec le mot qu'un client taperait.
// noindex: true = la page n'apparaît pas dans Google (pages utilitaires).
import { products } from './products.js';

export const SITE_NAME = 'NGOCK';

export const seo = {
  '/': {
    title: 'NGOCK, parements muraux en pierre naturelle de Pouma (Cameroun)',
    full: true, // pas de suffixe « | NGOCK »
    description: 'NGOCK transforme la pierre naturelle de Pouma en parements muraux pour intérieurs, façades et jardins. Simulez votre mur et recevez une estimation gratuite.',
  },
  '/produits': {
    title: 'Parements en pierre naturelle : rectangles et lamelles',
    description: 'Deux découpes de pierre naturelle de Pouma, rectangles et lamelles fines, en gris clair, gris sombre, noir et orange. Choisissez et calculez votre devis.',
  },
  '/applications': {
    title: 'Où poser la pierre naturelle : murs, façades, jardins',
    description: 'Murs intérieurs, façades, clôtures, jardins, hôtels et commerces : découvrez où poser un parement en pierre naturelle et essayez-le dans le simulateur.',
  },
  '/realisations': {
    title: 'Galerie : pierres, textures et parements',
    description: 'La pierre de Pouma de près : lamelles, rectangles, texture éclatée et pierres après la découpe. Les photos de chantiers sont ajoutées au fil des projets.',
  },
  '/bibliotheque': {
    title: 'Bibliothèque d’images de pierre naturelle',
    description: 'Murs, façades, salons, détails et pierre brute : toutes les images de la pierre naturelle de Pouma, classées par catégorie et téléchargeables.',
  },
  '/professionnels': {
    title: 'Pierre naturelle en gros pour professionnels',
    description: 'Architectes, décorateurs, entreprises BTP, promoteurs et magasins de matériaux : commandes de chantier et fourniture en gros de pierre naturelle NGOCK.',
  },
  '/a-propos': {
    title: 'À propos : NGOCK, pierre naturelle de Pouma',
    description: 'NGOCK est une marque camerounaise de parements muraux en pierre naturelle. Découvrez d’où vient la pierre de Pouma, comment elle est taillée et nos engagements.',
  },
  '/contact': {
    title: 'Contacter NGOCK : prix, livraison, échantillons',
    description: 'Une question sur un prix, une livraison, la pose ou un échantillon de pierre naturelle ? Écrivez à NGOCK sur WhatsApp ou par e-mail.',
  },
  '/devis': {
    title: 'Calculer mon devis de parement en pierre naturelle',
    description: 'Choisissez votre pierre, donnez les dimensions de vos murs et obtenez gratuitement la quantité à commander et une estimation. NGOCK la confirme avec vous.',
  },
  '/confidentialite': {
    title: 'Confidentialité et cookies',
    description: 'Comment le site NGOCK traite vos informations : aucun suivi publicitaire, un seul cookie pour retenir votre choix et garder votre devis.',
  },
  '/recherche': {
    title: 'Recherche',
    description: 'Rechercher une pierre, un produit, une application ou une image sur le site NGOCK.',
    noindex: true,
  },
  '/404': {
    title: 'Page introuvable',
    description: 'Cette page n’existe pas. Retrouvez les parements en pierre naturelle NGOCK dans le catalogue.',
    noindex: true,
  },
};

/** Titre et description d'une fiche produit. */
export const productSeo = (product) => ({
  title: product.name,
  description: `${product.summary} Pierre naturelle de Pouma, en gris clair, gris sombre, noir ou orange. Calculez votre devis en ligne.`,
});

/** Toutes les adresses à pré-générer (pages + fiches produit). */
export const allRoutes = () => [
  ...Object.keys(seo).filter((p) => p !== '/404'),
  ...products.map((p) => `/produits/${p.slug}`),
];

export const metaFor = (path) => {
  const product = path.startsWith('/produits/') && products.find((p) => `/produits/${p.slug}` === path);
  return product ? productSeo(product) : seo[path] ?? seo['/404'];
};

export const fullTitle = (meta) => (meta.full ? meta.title : `${meta.title} | ${SITE_NAME}`);
