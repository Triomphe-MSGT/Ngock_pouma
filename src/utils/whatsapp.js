import { site } from '../data/site.js';
import { formatArea, formatFCFA } from './format.js';

/** Numéro nettoyé, ou '' s'il est absent ou invalide. */
export function normalizeNumber(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '').replace(/^00/, '');
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : '';
}

/** Renvoie null tant que WHATSAPP_NUMBER n'est pas renseigné. */
export function whatsappUrl(message = '', number = site.WHATSAPP_NUMBER) {
  const digits = normalizeNumber(number);
  if (!digits) return null;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function buildQuoteMessage({ reference, client, project, quote }) {
  const partial = quote.total !== null && quote.hasUnknownFees ? ' (hors frais sur devis)' : '';
  return [
    'Bonjour NGOCK,',
    'Je souhaite obtenir un devis pour mon projet.',
    '',
    `Référence : ${reference}`,
    `Nom : ${client.name}`,
    `WhatsApp : ${client.phone}`,
    `Type de client : ${client.type}`,
    `Couleur : ${project.color}`,
    `Texture : ${project.texture}`,
    `Découpe : ${project.cut}`,
    `Prix au m² : ${formatFCFA(quote.unitPrice)}`,
    `Application : ${project.application}`,
    `Ville : ${project.city}`,
    `Surface nette : ${formatArea(quote.netArea)}`,
    `Quantité estimée : ${formatArea(quote.quantity)}`,
    `Estimation : ${formatFCFA(quote.total)}${partial}`,
    '',
    'Description :',
    project.description || 'Non précisée',
    '',
    'Merci de me contacter pour confirmer les détails et les conditions commerciales.',
  ].join('\n');
}

export function buildSampleMessage({ color, texture, cut }) {
  return [
    'Bonjour NGOCK,',
    'Je souhaite recevoir un échantillon de pierre.',
    '',
    `Couleur : ${color}`,
    `Texture : ${texture}`,
    `Découpe : ${cut}`,
    '',
    'Merci de me préciser le prix et la livraison.',
  ].join('\n');
}

export function buildRequestMessage(intro, fields) {
  const lines = fields.filter(([, value]) => value).map(([label, value]) => `${label} : ${value}`);
  return ['Bonjour NGOCK,', intro, '', ...lines, '', 'Merci de me recontacter.'].join('\n');
}
