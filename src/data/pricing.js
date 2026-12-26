// TARIFS en FCFA. null = non configuré : le site affiche « Sur devis ».
export const pricing = {
  // Marge de découpe : 0.1 = 10 %. À valider par NGOCK.
  wasteRate: 0.1,

  // Prix au m² par type de pierre : 'couleur|texture|découpe' (voir stones.js).
  // Une combinaison absente s'affiche « Sur devis ».
  pricePerM2: {
    // 'ocre|eclatee|lamelles': 15000,
  },

  // Zones de livraison. fee: null = « Sur devis ».
  // Exemple : { id: 'zone-1', label: 'Nom de la zone', fee: 25000 }
  deliveryZones: [],

  // Frais de traitement facultatifs, désactivés par défaut.
  processingFee: { enabled: false, label: 'Frais de traitement', description: '', amount: null },
};
