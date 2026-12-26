import { useEffect } from 'react';
import { fullTitle } from '../data/seo.js';

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '');

function setMeta(selector, attr, value) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

/** Applique le titre et la description d'une page (objet de seo.js) : navigateur, partage et Google. */
export function usePage(meta, path = location.pathname) {
  const { title, description = '', noindex = false } = meta;
  useEffect(() => {
    const t = fullTitle(meta);
    document.title = t;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', t);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[name="robots"]', 'content', noindex ? 'noindex, follow' : 'index, follow');
    if (SITE_URL) {
      setMeta('link[rel="canonical"]', 'href', SITE_URL + path);
      setMeta('meta[property="og:url"]', 'content', SITE_URL + path);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, noindex, path]);
}
