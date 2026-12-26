import { useEffect, useState } from 'react';
import { getConsent } from '../utils/consent.js';

// Cookies acceptés : le brouillon est gardé par le navigateur d'une visite à l'autre ; sinon, le temps de l'onglet.
const store = () => (getConsent() === 'oui' ? localStorage : sessionStorage);

/** Brouillon de formulaire qui survit à un rechargement (et à une nouvelle visite si les cookies sont acceptés). */
export function useDraft(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(store().getItem(key));
      return saved ? { ...initial, ...saved } : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      store().setItem(key, JSON.stringify(value));
    } catch {
      // Stockage indisponible : le formulaire fonctionne sans brouillon.
    }
  }, [key, value]);
  return [value, setValue];
}
