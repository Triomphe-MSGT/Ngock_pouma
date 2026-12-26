import { Link } from 'react-router-dom';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';

export default function NotFound() {
  usePage(seo['/404'], '/404');
  return (
    <div className="band">
      <PageHead title="Cette page n’existe pas">Le lien est peut-être ancien. Retrouvez nos pierres dans le catalogue.</PageHead>
      <div className="actions">
        <Link className="btn btn-main" to="/produits">Voir les produits</Link>
        <Link className="btn btn-line" to="/">Revenir à l’accueil</Link>
      </div>
    </div>
  );
}
