import { useEffect } from 'react';

// Éléments qui apparaissent en fondu au défilement (ajoutés par JS : sans JS, tout reste visible).
const TARGETS = [
  '.band > .head', '.band > .page-head', '.product', '.mosaic > li', '.strip > li',
  '.swatches > li', '.benefits > div', '.steps', '.wide', '.panel', '.project', '.gallery > li',
  '.cta > *', '.split-text', '.detail > *', '.prose',
].join(',');

/** Révélation au défilement + barre de navigation qui prend du relief une fois la page descendue. */
export function useEffects(pathname) {
  useEffect(() => {
    const onScroll = () => document.documentElement.toggleAttribute('data-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const items = [...document.querySelectorAll(TARGETS)];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--d', `${(i % 4) * 90}ms`); // léger décalage entre voisins
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);
}
