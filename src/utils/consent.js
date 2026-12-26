import { useSyncExternalStore } from 'react';

// Consentement aux cookies : un seul cookie, « ngock_consent », valeur 'oui' ou 'non'.
// Accepter = le site mémorise votre devis d'une visite à l'autre. Refuser = rien n'est mémorisé après la fermeture de l'onglet.
const NAME = 'ngock_consent';
const listeners = new Set();
let reopened = false;

export function getConsent() {
  const m = document.cookie.match(new RegExp(`(?:^|; )${NAME}=(oui|non)`));
  return m ? m[1] : null;
}

export function setConsent(value) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${NAME}=${value}; Max-Age=${60 * 60 * 24 * 180}; Path=/; SameSite=Lax${secure}`;
  if (value === 'non') {
    // Refus : on efface ce qui avait pu être mémorisé plus longtemps.
    try { localStorage.removeItem('ngock-devis'); } catch { /* stockage indisponible */ }
  }
  reopened = false;
  listeners.forEach((l) => l());
}

export function reopenConsent() {
  reopened = true;
  listeners.forEach((l) => l());
}

const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
const snapshot = () => (reopened ? 'ouvert' : getConsent() ?? 'inconnu');

/** 'oui' | 'non' | 'inconnu' (pas encore choisi) | 'ouvert' (l'utilisateur veut modifier son choix). */
export const useConsent = () => useSyncExternalStore(subscribe, snapshot, () => 'oui');
