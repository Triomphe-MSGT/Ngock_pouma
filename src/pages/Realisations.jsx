import { Link } from 'react-router-dom';
import { materials, projects } from '../data/gallery.js';
import { asset } from '../utils/asset.js';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';

export default function Realisations() {
  usePage(seo['/realisations'], '/realisations');
  return (
    <div className="band">
      <PageHead title="Réalisations">
        {projects.length ? 'Nos chantiers et nos pierres en photos.' : 'Découvrez nos pierres de près. Les photos de chantiers seront ajoutées ici au fil des projets.'}
      </PageHead>
      {projects.map((p) => (
        <article key={p.title} className="project">
          <div className={p.before ? 'pair' : undefined}>
            {p.before && <figure><img src={asset(p.before)} alt={`${p.title}, avant`} loading="lazy" /><figcaption>Avant</figcaption></figure>}
            <figure><img src={asset(p.after)} alt={p.before ? `${p.title}, après` : p.title} loading="lazy" />{p.before && <figcaption>Après</figcaption>}</figure>
          </div>
          <h2>{p.title}</h2>
          <p>{[p.city, p.text].filter(Boolean).join('. ')}</p>
        </article>
      ))}
      {projects.length > 0 && <h2 className="spaced">Produits et matières</h2>}
      <ul className="gallery">
        {materials.map((m) => (
          <li key={m.src}><figure><img src={asset(m.src)} alt={m.alt} loading="lazy" /><figcaption>{m.caption}</figcaption></figure></li>
        ))}
      </ul>
      <p className="spaced"><Link className="btn btn-main" to="/devis">Calculer mon devis</Link></p>
    </div>
  );
}
