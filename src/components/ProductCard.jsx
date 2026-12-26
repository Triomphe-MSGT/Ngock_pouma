import { Link } from 'react-router-dom';
import { asset } from '../utils/asset.js';

export default function ProductCard({ product }) {
  return (
    <article className="product">
      <Link to={`/produits/${product.slug}`} tabIndex={-1} aria-hidden="true">
        <img src={asset(product.image)} alt="" loading="lazy" width="551" height="704" />
      </Link>
      <h3>{product.name}</h3>
      <p>{product.summary}</p>
      <div className="actions">
        <Link className="btn btn-main" to={`/devis?decoupe=${product.cut}`}>Calculer mon devis</Link>
        <Link className="btn btn-line" to={`/produits/${product.slug}`} aria-label={`Voir le produit ${product.name}`}>Voir le produit</Link>
      </div>
    </article>
  );
}
