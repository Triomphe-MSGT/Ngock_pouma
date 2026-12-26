import test from 'node:test';
import assert from 'node:assert/strict';
import { computeQuantity, computeQuote, computeSurface, parseNumber } from '../src/utils/calculator.js';
import { buildQuoteMessage, normalizeNumber, whatsappUrl } from '../src/utils/whatsapp.js';
import { createQuoteReference } from '../src/utils/quoteReference.js';
import { stoneId } from '../src/data/stones.js';
import { formatFCFA } from '../src/utils/format.js';

// Valeurs fictives, réservées aux tests.
const pricing = {
  wasteRate: 0.1,
  pricePerM2: { a: 10000, zero: 0 },
  deliveryZones: [{ id: 'z', label: 'Zone', fee: 5000 }, { id: 'inconnue', label: 'Autre', fee: null }],
  processingFee: { enabled: false, label: 'Traitement', description: '', amount: 2000 },
};

test('un seul mur', () => assert.equal(computeSurface([{ length: '5', height: '3', count: '1' }]).net, 15));
test('plusieurs murs, virgule décimale', () => {
  const s = computeSurface([{ length: '4,5', height: '2.5', count: 2 }, { length: 3, height: 2, count: 1 }]);
  assert.equal(s.net, 28.5);
});
test('portes et fenêtres déduites', () => {
  const s = computeSurface([{ length: 5, height: 3, count: 1 }], [{ length: 0.9, height: 2.1, count: 1 }, { length: 1, height: 1, count: 2 }]);
  assert.deepEqual([s.gross, s.openings, s.net], [15, 3.89, 11.11]);
});
test('surfaces nulles ou invalides refusées', () => {
  for (const length of ['', '0', '-2', 'abc', '1e3', Infinity]) {
    const s = computeSurface([{ length, height: 2, count: 1 }]);
    assert.equal(s.valid, false);
    assert.equal(s.net, 0);
    assert.ok(s.wallErrors[0].length);
  }
  assert.equal(computeSurface([{ length: 2, height: 2, count: 1.5 }]).valid, false);
  assert.equal(computeSurface([]).valid, false);
  assert.ok(Number.isNaN(parseNumber('1 2')));
});
test('ouvertures supérieures ou égales au mur refusées', () => {
  assert.equal(computeSurface([{ length: 2, height: 2 }], [{ length: 2, height: 2 }]).valid, false);
});
test('marge de découpe', () => {
  assert.equal(computeQuantity(15, 0.1), 16.5);
  assert.equal(computeQuantity(15, 0), 15);
  assert.throws(() => computeQuantity(15, -1));
});
test('montant avec livraison connue', () => {
  const q = computeQuote({ netArea: 15, productId: 'a', zoneId: 'z', pricing });
  assert.deepEqual([q.productTotal, q.total, q.hasUnknownFees], [165000, 170000, false]);
});
test('livraison non disponible : total partiel', () => {
  for (const zoneId of ['', 'inconnue']) {
    const q = computeQuote({ netArea: 15, productId: 'a', zoneId, pricing });
    assert.deepEqual([q.total, q.hasUnknownFees], [165000, true]);
  }
});
test('prix non configuré : sur devis', () => {
  for (const productId of ['absent', 'zero']) {
    const q = computeQuote({ netArea: 15, productId, zoneId: 'z', pricing });
    assert.equal(q.total, null);
    assert.equal(formatFCFA(q.total), 'Sur devis');
  }
});
test('frais de traitement seulement si activés', () => {
  const on = { ...pricing, processingFee: { ...pricing.processingFee, enabled: true } };
  assert.equal(computeQuote({ netArea: 15, productId: 'a', zoneId: 'z', pricing: on }).total, 172000);
});
test('numéro WhatsApp', () => {
  assert.equal(whatsappUrl('x', ''), null);
  assert.equal(normalizeNumber('+237 600 00 00 00'), '237600000000');
  assert.equal(normalizeNumber('12'), '');
});
test('message prérempli complet et encodé', () => {
  const quote = computeQuote({ netArea: 15, productId: 'a', zoneId: '', pricing });
  const message = buildQuoteMessage({
    reference: 'NGK-TEST', client: { name: 'Test & Co', phone: '600', type: 'Particulier' },
    project: { color: 'Ocre', texture: 'Lisse', cut: 'Rectangles', application: 'Façade', city: 'Douala', description: 'Mur #1' }, quote,
  });
  assert.match(message, /Couleur : Ocre\nTexture : Lisse\nDécoupe : Rectangles\nPrix au m² : 10 000 FCFA/);
  assert.match(message, /Surface nette : 15,00 m²/);
  assert.match(message, /Quantité estimée : 16,50 m²/);
  assert.match(message, /Estimation : 165 000 FCFA \(hors frais sur devis\)/);
  assert.equal(new URL(whatsappUrl(message, '237600000000')).searchParams.get('text'), message);
});
test('référence', () => assert.match(createQuoteReference(new Date(2026, 0, 5)), /^NGK-260105-[A-Z2-9]{4}$/));
test('un prix par combinaison couleur, texture et découpe', () => {
  const ocre = { color: 'ocre', texture: 'eclatee', cut: 'lamelles' };
  const p = { ...pricing, pricePerM2: { [stoneId(ocre)]: 12000, [stoneId({ ...ocre, texture: 'lisse' })]: 14000 } };
  const unit = (s) => computeQuote({ netArea: 10, productId: stoneId(s), pricing: p }).unitPrice;
  assert.equal(unit(ocre), 12000);
  assert.equal(unit({ ...ocre, texture: 'lisse' }), 14000);
  assert.equal(unit({ ...ocre, cut: 'rectangles' }), null);
});
