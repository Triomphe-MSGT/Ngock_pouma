// TYPES DE PIERRE : une couleur + une texture + une découpe = un prix.
// Options proposées d'après les photos : à confirmer par NGOCK.
// Pour ajouter une couleur 'vert' : une photo de pierre dans images/pierres/vert.webp,
// une photo de mur dans images/murs/vert.webp et, si possible, des photos en situation
// images/scenes/salon-vert.webp et facade-vert.webp (puis l'ajouter à `scenePhotos` ci-dessous).
export const colors = [
  { id: 'gris', label: 'Gris clair' },
  { id: 'gris-sombre', label: 'Gris sombre' },
  { id: 'noir', label: 'Noir' },
  { id: 'orange', label: 'Orange' },
];

// Couleurs disposant d'une photo en situation (salon, façade).
export const scenePhotos = { salon: ['gris', 'noir', 'orange'], facade: ['gris', 'noir', 'orange'] };

// photographed: false = aucune photo de cette texture pour l'instant ; le site le précise au client.
export const textures = [
  { id: 'eclatee', label: 'Éclatée', photographed: true },
  { id: 'lisse', label: 'Lisse', photographed: false },
];

// photographed: false = les photos montrent la découpe rectangulaire ; le site le précise au client.
export const cuts = [
  { id: 'lamelles', label: 'Lamelles fines', photographed: false },
  { id: 'rectangles', label: 'Rectangles', photographed: true },
];

export const defaultStone = { color: 'gris', texture: 'eclatee', cut: 'rectangles' };

/** Clé de tarif, ex. 'ocre|eclatee|lamelles' (voir pricing.js). */
export const stoneId = ({ color, texture, cut }) => [color, texture, cut].join('|');

const labelOf = (list, id) => list.find((item) => item.id === id)?.label ?? '';

export const stoneLabels = ({ color, texture, cut }) => ({
  color: labelOf(colors, color),
  texture: labelOf(textures, texture),
  cut: labelOf(cuts, cut),
});

export const stoneName = (stone) => {
  const { color, texture, cut } = stoneLabels(stone);
  return `${color}, ${texture.toLowerCase()}, ${cut.toLowerCase()}`;
};

export const wallImage = ({ color }) => `images/murs/${color}.webp`;
/** Photo en situation (salon, façade), ou null si cette couleur n'en a pas encore. */
export const sceneImage = (scene, color) => (scenePhotos[scene]?.includes(color) ? `images/scenes/${scene}-${color}.webp` : null);
export const stoneImage = (color) => `images/pierres/${color}.webp`;

/** Remplace toute option inconnue (lien modifié, ancienne session) par celle par défaut. */
export function sanitizeStone(stone = {}) {
  const pick = (list, id, fallback) => (list.some((item) => item.id === id) ? id : fallback);
  return {
    color: pick(colors, stone.color, defaultStone.color),
    texture: pick(textures, stone.texture, defaultStone.texture),
    cut: pick(cuts, stone.cut, defaultStone.cut),
  };
}
