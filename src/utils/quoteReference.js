// Référence générée dans le navigateur : NGK-AAMMJJ-XXXX (sans I, L, O, 0, 1).
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export function createQuoteReference(date = new Date(), random = Math.random) {
  const pad = (n) => String(n).padStart(2, '0');
  const day = `${pad(date.getFullYear() % 100)}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
  const code = Array.from({ length: 4 }, () => ALPHABET[Math.floor(random() * ALPHABET.length)]).join('');
  return `NGK-${day}-${code}`;
}
