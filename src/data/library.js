// BIBLIOTHÈQUE D'IMAGES : organisation.
// Les images viennent de public/images/<dossier>/ (liste générée automatiquement).
// Ici on ne règle que les libellés : tout est facultatif, une image ou un dossier
// non listé s'affiche quand même (nom du fichier mis en forme).
import { libraryFiles } from './library.generated.js';

// Dossier -> nom de catégorie, dans l'ordre d'affichage voulu.
export const categoryLabels = {
  scenes: 'Pierre en situation',
  facades: 'Façades et extérieurs',
  interieurs: 'Intérieurs',
  details: 'Détails et échantillons',
  'pierre-brute': 'Pierre brute et stock',
  murs: 'Couleurs de mur',
  photos: 'Matière',
};

// Légendes précises par fichier (chemin relatif à public/images/).
export const captions = {
  'facades/piscine-bordure-pierre.webp': 'Bordure de piscine en pierre',
  'facades/pilier-echelle.webp': 'Pilier en cours de pose',
  'facades/soubassement-allee.webp': 'Soubassement le long d’une allée',
  'facades/mur-soutenement-fleuri.webp': 'Mur de soutènement et fleurs',
  'facades/angle-fenetre-grille.webp': 'Angle de mur avec fenêtre à grille',
  'facades/piliers-portail.webp': 'Piliers de portail et clôture',
  'facades/mur-courbe-porte-fer.webp': 'Mur courbe et porte en fer forgé',
  'facades/angle-mur-exterieur.webp': 'Angle de mur extérieur',
  'interieurs/salle-de-bain-pierre.webp': 'Salle de bain avec mur de pierre',
  'interieurs/mur-escalier.webp': 'Mur d’escalier en pierre claire',
  'interieurs/cheminee-pierre.webp': 'Cheminée habillée de pierre',
  'interieurs/echantillon-encadre.webp': 'Échantillon de pierre encadré',
  'pierre-brute/tas-pierre-grise.webp': 'Tas de pierre grise',
  'pierre-brute/tas-pierre-carriere.webp': 'Pierres en tas à la carrière',
  'pierre-brute/tas-pierre-ocre.webp': 'Tas de pierre ocre',
  'pierre-brute/palettes-pierre.webp': 'Pierres empilées sur palettes',
  'details/mur-pierre-noire-irreguliere.webp': 'Mur en pierre noire irrégulière',
  'details/panneau-lamelles-ocre.webp': 'Panneau de lamelles ocre',
  'details/ouvrier-presente-panneau.webp': 'Panneau de pierre présenté sur chantier',
  'details/carreaux-orange-gros-plan.webp': 'Carreaux orange en gros plan',
  'details/pierre-grise-en-main.webp': 'Pierre grise dans la main',
  'details/panneau-lamelles-sombre.webp': 'Panneau de lamelles sombres',
  'photos/detail-lamelles.webp': 'Lamelles fines vues de près',
  'photos/detail-rectangles.webp': 'Rectangles, texture éclatée',
  'photos/maison.webp': 'Maison avec soubassement et piliers en pierre',
  'photos/muret.webp': 'Muret et pilier en pierre',
  'photos/mur-pierre.webp': 'Angle de mur en pierre naturelle',
  'photos/panneau-lamelles.webp': 'Panneau de lamelles assemblées',
  'photos/pierres-decoupees.webp': 'Pierres après la découpe',
};

const pretty = (s) => { const t = s.replace(/[-_]+/g, ' ').trim(); return t.charAt(0).toUpperCase() + t.slice(1); };

export const images = libraryFiles.map((i) => {
  const key = i.src.replace(/^images\//, '');
  const title = captions[key] ?? pretty(i.name);
  return { ...i, title, category: i.folder };
});

const order = Object.keys(categoryLabels);
export const categories = [...new Set(images.map((i) => i.category))]
  .sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99) || a.localeCompare(b))
  .map((id) => ({ id, label: categoryLabels[id] ?? pretty(id), count: images.filter((i) => i.category === id).length }));
