// Fonctions pures, sans dépendance à l'interface.
const EPSILON = 1e-9;
const round2 = (n) => Math.round((n + EPSILON) * 100) / 100;

/** Accepte « 3,5 » comme « 3.5 ». Renvoie NaN si la saisie n'est pas un nombre. */
export function parseNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : NaN;
  const text = String(value ?? '').trim().replace(',', '.');
  return /^\d+(\.\d+)?$|^\.\d+$/.test(text) ? Number(text) : NaN;
}

/** Valide une ligne (mur ou ouverture) et renvoie { area, errors }. */
export function measureRow({ length, height, count = 1 }) {
  const l = parseNumber(length);
  const h = parseNumber(height);
  const c = parseNumber(count);
  const errors = {};
  if (!(l > 0)) errors.length = 'Indiquez une longueur supérieure à 0.';
  if (!(h > 0)) errors.height = 'Indiquez une hauteur supérieure à 0.';
  if (!(Number.isInteger(c) && c > 0)) errors.count = 'Indiquez un nombre entier, 1 ou plus.';
  return { area: Object.keys(errors).length ? 0 : l * h * c, errors };
}

export function computeSurface(walls, openings = []) {
  const wallRows = walls.map(measureRow);
  const openingRows = openings.map(measureRow);
  const sum = (rows) => rows.reduce((total, row) => total + row.area, 0);
  const gross = sum(wallRows);
  const deducted = sum(openingRows);
  const rowsValid = [...wallRows, ...openingRows].every((r) => !Object.keys(r.errors).length);

  let error = '';
  if (!walls.length) error = 'Ajoutez au moins une surface.';
  else if (!rowsValid) error = 'Complétez les dimensions signalées.';
  else if (gross - deducted <= EPSILON) {
    error = 'Les ouvertures couvrent toute la surface. Vérifiez leurs dimensions.';
  }
  return {
    gross: round2(gross),
    openings: round2(deducted),
    net: error ? 0 : round2(gross - deducted),
    wallErrors: wallRows.map((r) => r.errors),
    openingErrors: openingRows.map((r) => r.errors),
    valid: !error,
    error,
  };
}

export function computeQuantity(netArea, wasteRate) {
  if (!(netArea > 0)) return 0;
  if (!(wasteRate >= 0)) throw new RangeError('Le taux de marge doit être positif ou nul.');
  return round2(netArea * (1 + wasteRate));
}

const isAmount = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0;

/**
 * total vaut null (« Sur devis ») si le prix du produit n'est pas configuré.
 * Des frais inconnus sont listés avec amount: null et rendent le total partiel.
 */
export function computeQuote({ netArea, productId, zoneId = '', pricing }) {
  const quantity = computeQuantity(netArea, pricing.wasteRate);
  const price = pricing.pricePerM2[productId];
  const unitPrice = isAmount(price) && price > 0 ? price : null;
  const productTotal = unitPrice === null ? null : Math.round(quantity * unitPrice);

  const zone = pricing.deliveryZones.find((z) => z.id === zoneId);
  const fees = [
    {
      id: 'delivery',
      label: zone ? `Livraison (${zone.label})` : 'Livraison',
      amount: isAmount(zone?.fee) ? zone.fee : null,
    },
  ];
  const { processingFee } = pricing;
  if (processingFee?.enabled) {
    fees.push({
      id: 'processing',
      label: processingFee.label,
      description: processingFee.description,
      amount: isAmount(processingFee.amount) ? processingFee.amount : null,
    });
  }
  return {
    netArea,
    quantity,
    unitPrice,
    productTotal,
    fees,
    total: productTotal === null ? null : productTotal + fees.reduce((t, f) => t + (f.amount ?? 0), 0),
    hasUnknownFees: fees.some((f) => f.amount === null),
  };
}
