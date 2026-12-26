import { Link } from 'react-router-dom';
import { products } from '../data/products.js';
import { colors, cuts, wallImage } from '../data/stones.js';
import { asset } from '../utils/asset.js';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function Products() {
  usePage(seo['/produits'], '/produits');
  return (
    <div className="band">
      <PageHead title="Nos produits">Deux découpes de pierre naturelle de Pouma : les rectangles et les lamelles fines. Le prix au m² dépend de la couleur, de la texture et de la découpe.</PageHead>
      <div className="products">{products.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      <h2 className="spaced">Choisir sa couleur</h2>
      <ul className="swatches">
        {cuts.filter((cut) => cut.photographed).flatMap((cut) => colors.map((color) => (
          <li key={cut.id + color.id}>
            <Link to={`/devis?couleur=${color.id}&decoupe=${cut.id}`}>
              <img src={asset(wallImage({ color: color.id, cut: cut.id }))} alt="" loading="lazy" width="400" height="240" />
              <strong>{color.label}</strong>
              <span>{cut.label}</span>
            </Link>
          </li>
        )))}
      </ul>
      <p className="note">Ces photos montrent la couleur de chaque pierre. Chaque pierre naturelle a ses propres nuances : le rendu sur votre mur peut légèrement varier.</p>
    </div>
  );
}
