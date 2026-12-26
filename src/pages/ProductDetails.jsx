import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findProduct } from '../data/products.js';
import { colors, textures, stoneId, stoneImage, wallImage } from '../data/stones.js';
import { pricing } from '../data/pricing.js';
import { formatFCFA } from '../utils/format.js';
import { asset } from '../utils/asset.js';
import { usePage } from '../hooks/usePage.js';
import { productSeo } from '../data/seo.js';
import NotFound from './NotFound.jsx';

export default function ProductDetails() {
  const product = findProduct(useParams().slug);
  return product ? <Details key={product.slug} product={product} /> : <NotFound />;
}

function Details({ product }) {
  const [color, setColor] = useState('');
  usePage(productSeo(product), `/produits/${product.slug}`);
  const image = color
    ? { src: wallImage({ color, cut: product.cut }), alt: `${product.name}, ${colors.find((c) => c.id === color).label.toLowerCase()}` }
    : { src: product.image, alt: product.alt };
  const specs = [
    // [libellé, valeur, texte affiché tant que la valeur n'est pas renseignée dans products.js]
    ['Référence', product.reference, 'Sur devis'],
    ['Dimensions', product.dimensions, 'Personnalisable'],
    ['Épaisseur', product.thickness, 'Sur devis'],
    ['Finition', product.finish, 'Personnalisable'],
    ['Disponibilité', product.availability, 'Sur devis'],
  ];
  return (
    <div className="band detail">
      <div className="detail-media">
        <img src={asset(image.src)} alt={image.alt} width="700" height="620" />
        {product.gallery.map((g) => <img key={g.src} src={asset(g.src)} alt={g.alt} loading="lazy" width="700" height="420" />)}
      </div>
      <div className="detail-text">
        <Link to="/produits">Tous les produits</Link>
        <h1>{product.name}</h1>
        <p>{product.summary}</p>
        <fieldset className="choice">
          <legend>Couleur</legend>
          <div className="choice-thumbs">
            {colors.map((c) => (
              <label key={c.id} className="thumb">
                <input type="radio" name="couleur" checked={color === c.id} onChange={() => setColor(c.id)} />
                <img src={asset(stoneImage(c.id))} alt="" width="160" height="72" />
                <span>{c.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <dl className="summary">
          {textures.map((t) => (
            <div key={t.id}>
              <dt>Prix au m², texture {t.label.toLowerCase()}</dt>
              <dd>{color ? formatFCFA(pricing.pricePerM2[stoneId({ color, texture: t.id, cut: product.cut })]) : 'Choisissez une couleur'}</dd>
            </div>
          ))}
          {specs.map(([label, value, fallback]) => <div key={label}><dt>{label}</dt><dd>{value ?? fallback}</dd></div>)}
          <div><dt>Applications</dt><dd>{product.applications.join(', ')}</dd></div>
        </dl>
        <div className="actions">
          <Link className="btn btn-main" to={`/devis?decoupe=${product.cut}${color && `&couleur=${color}`}`}>Calculer mon devis</Link>
          <Link className="btn btn-line" to="/contact">Contacter NGOCK</Link>
        </div>
      </div>
    </div>
  );
}
