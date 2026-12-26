// PARAMÈTRES GÉNÉRAUX DE NGOCK
// Une valeur vide ('') signifie « à renseigner » : le site masque alors
// l'information ou le bouton concerné, sans rien inventer.
export const site = {
  name: 'NGOCK',
  slogan: 'La pierre naturelle qui sublime vos espaces.',

  // Numéro WhatsApp unique, utilisé par tous les boutons.
  // Format international, chiffres uniquement, ex. 2376XXXXXXXX.
  WHATSAPP_NUMBER: '237672406713',

  phone: '', // ex. '+237 6XX XX XX XX'
  email: 'triomphe1980@gmail.com',
  address: '', // seulement une adresse confirmée

  // Adresses complètes, ex. 'https://www.facebook.com/…'
  facebook: '',
  instagram: '',
  tiktok: '',

  // Vidéo d'accueil : déposer le fichier dans public/videos/, puis 'videos/presentation.mp4'.
  // Le bouton « Voir la vidéo » apparaît dès que cette valeur est remplie.
  heroVideo: 'videos/presentation.mp4',
  heroImage: 'images/scenes/facade-orange.webp',
};
