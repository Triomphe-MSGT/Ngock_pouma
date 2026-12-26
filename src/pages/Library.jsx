import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { images, categories } from '../data/library.js';
import { asset } from '../utils/asset.js';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';

const kb = (n) => `${Math.max(1, Math.round(n / 1024))} Ko`;

export default function Library() {
  usePage(seo['/bibliotheque'], '/bibliotheque');
  const [params, setParams] = useSearchParams();
  const active = categories.some((c) => c.id === params.get('categorie')) ? params.get('categorie') : 'toutes';
  const list = active === 'toutes' ? images : images.filter((i) => i.category === active);
  const [index, setIndex] = useState(null);
  const dialog = useRef(null);
  const current = index === null ? null : list[index];

  const choose = (id) => setParams(id === 'toutes' ? {} : { categorie: id }, { replace: true });
  const open = (i) => setIndex(i);
  const step = (d) => setIndex((i) => (i + d + list.length) % list.length);

  useEffect(() => {
    const d = dialog.current;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  return (
    <div className="band">
      <PageHead title="Bibliothèque d’images">
        {images.length} images de la pierre naturelle : murs, façades, salons, détails et pierre brute. Cliquez sur une image pour l’agrandir. Ces photos illustrent la pierre et ses usages : toutes ne montrent pas des chantiers NGOCK.
      </PageHead>

      <fieldset className="library-filter">
        <legend className="sr">Filtrer par catégorie</legend>
        <div className="chips">
          {[{ id: 'toutes', label: 'Toutes', count: images.length }, ...categories].map((c) => (
            <label key={c.id} className="chip">
              <input type="radio" name="categorie" value={c.id} checked={active === c.id} onChange={() => choose(c.id)} />
              {c.label} <span className="count">{c.count}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {list.length === 0 ? <p>Aucune image dans cette catégorie pour l’instant.</p> : (
        <ul className="library">
          {list.map((img, i) => (
            <li key={img.src}>
              <button type="button" onClick={() => open(i)} aria-label={`Agrandir : ${img.title}`}>
                <img src={asset(img.src)} alt={img.title} loading="lazy" />
                <span>{img.title}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog ref={dialog} className="lightbox" aria-label="Image agrandie" onClose={() => setIndex(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {current && (
          <figure>
            <img src={asset(current.src)} alt={current.title} />
            <figcaption>
              <span><strong>{current.title}</strong> · {categories.find((c) => c.id === current.category)?.label} · {kb(current.size)} · {index + 1}/{list.length}</span>
              <span className="actions">
                <a className="btn btn-sand" href={asset(current.src)} download><Download aria-hidden="true" size={18} />Télécharger</a>
              </span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="btn btn-dark icon lb-close" aria-label="Fermer" onClick={() => dialog.current.close()}><X aria-hidden="true" size={22} /></button>
        {list.length > 1 && (
          <>
            <button type="button" className="btn btn-dark icon lb-prev" aria-label="Image précédente" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" size={24} /></button>
            <button type="button" className="btn btn-dark icon lb-next" aria-label="Image suivante" onClick={() => step(1)}><ChevronRight aria-hidden="true" size={24} /></button>
          </>
        )}
      </dialog>
    </div>
  );
}
