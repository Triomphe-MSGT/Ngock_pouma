import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { search } from '../data/searchIndex.js';
import { asset } from '../utils/asset.js';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';

export default function Search() {
  usePage(seo['/recherche'], '/recherche');
  const [params, setParams] = useSearchParams();
  const q = (params.get('q') ?? '').slice(0, 80);
  const results = search(q);

  return (
    <div className="band">
      <PageHead title="Recherche" />
      <form className="search-form" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="q" className="sr">Rechercher sur le site</label>
        <SearchIcon aria-hidden="true" size={22} />
        <input id="q" type="search" value={q} maxLength={80} autoFocus autoComplete="off" enterKeyHint="search"
          placeholder="Exemple : façade, noir, salon, lamelles"
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} />
      </form>

      <p className="search-count" role="status" aria-live="polite">
        {!q.trim() ? 'Tapez un mot pour commencer.' : results.length ? `${results.length} résultat${results.length > 1 ? 's' : ''}` : `Aucun résultat pour « ${q} ». Essayez « façade », « salon », « orange » ou « devis ».`}
      </p>

      <ul className="results">
        {results.slice(0, 60).map((r) => (
          <li key={r.type + r.to + r.title}>
            <Link to={r.to}>
              {r.image ? <img src={asset(r.image)} alt="" loading="lazy" width="96" height="64" /> : <span className="results-ph" aria-hidden="true" />}
              <span><small>{r.type}</small><strong>{r.title}</strong></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
