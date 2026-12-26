export const ON_QUOTE = 'Sur devis';

const integer = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// Espaces simples : les espaces insécables fines s'affichent mal dans certains messages.
const plain = (text) => text.replace(/[\u202f\u00a0]/g, ' ');

export const formatFCFA = (amount) =>
  amount === null || amount === undefined ? ON_QUOTE : `${plain(integer.format(amount))} FCFA`;
export const formatArea = (area) => `${plain(decimal.format(area))} m²`;
