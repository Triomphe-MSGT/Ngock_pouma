import { Link } from 'react-router-dom';
import { products } from '../data/products.js';
import { colors, stoneImage } from '../data/stones.js';
import { materials } from '../data/gallery.js';
import { asset } from '../utils/asset.js';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import HeroVideo from '../components/HeroVideo.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ApplicationGrid from '../components/ApplicationGrid.jsx';
import ContactList from '../components/ContactList.jsx';

const benefits = [
  ['Chaque pièce est unique', 'Les nuances et la texture viennent de la pierre elle-même.'],
  ['Un mur composé, pas répété', 'Les pièces rectangulaires de différentes dimensions s’assemblent librement.'],
  ['Dedans comme dehors', 'Le même parement relie votre salon, votre façade et votre jardin.'],
  ['Une pierre camerounaise', 'Elle provient de Pouma et NGOCK la transforme.'],
];

export default function Home() {
  usePage(seo['/'], '/');
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Pierre naturelle · Pouma, Cameroun</p>
          <h1>La pierre naturelle qui sublime vos espaces</h1>
          <p>NGOCK transforme la pierre de Pouma, au Cameroun, en parements muraux pour vos intérieurs, façades, clôtures et jardins.</p>
          <div className="actions">
            <Link className="btn btn-main hero-quote" to="/devis">Calculer mon devis</Link>
            <Link className="btn btn-line" to="/produits">Découvrir nos produits</Link>
          </div>
          <ul className="hero-colors" aria-label="Choisir une couleur">
            {colors.map((c) => (
              <li key={c.id}><Link to={`/devis?couleur=${c.id}`}><img src={asset(stoneImage(c.id))} alt="" width="320" height="144" />{c.label}</Link></li>
            ))}
          </ul>
        </div>
        <HeroVideo />
      </section>

      <section className="band">
        <div className="head">
          <h2>Des parements en pierre pour habiller vos murs</h2>
          <Link to="/produits">Voir tous les produits</Link>
        </div>
        <p className="intro">Un parement est un revêtement de pierre posé sur un mur : il change son aspect sans reconstruire le mur. NGOCK propose deux découpes.</p>
        <div className="products">{products.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>

      <section className="split dark">
        <div className="split-text">
          <h2>Voyez la pierre sur votre mur</h2>
          <p>Choisissez la couleur et la découpe, puis voyez le rendu sur un mur, dans un salon ou sur une façade. Le simulateur calcule ensuite la quantité de pierre à commander.</p>
          <Link className="btn btn-sand" to="/devis">Essayer le simulateur</Link>
        </div>
        <ul className="color-strip">
          {colors.map((c) => (
            <li key={c.id}>
              <Link to={`/devis?couleur=${c.id}`}>
                <img src={asset(`images/murs/${c.id}.webp`)} alt="" loading="lazy" width="300" height="420" />
                <span><img src={asset(stoneImage(c.id))} alt="" loading="lazy" width="40" height="24" />{c.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="band stone">
        <div className="head">
          <h2>Où poser la pierre</h2>
          <Link to="/applications">Voir les applications</Link>
        </div>
        <ApplicationGrid />
        <p className="note">Images d’inspiration : elles ne montrent pas des chantiers réalisés par NGOCK.</p>
      </section>

      <section className="band two">
        <div>
          <h2>Pourquoi choisir la pierre de Pouma</h2>
          <dl className="benefits">
            {benefits.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
        <div>
          <h2>De la carrière à votre mur</h2>
          <img className="wide" src={asset('images/photos/pierres-decoupees.webp')} alt="Pierres découpées en pièces rectangulaires" loading="lazy" width="551" height="188" />
          <ol className="steps">
            <li><strong>La pierre</strong> est extraite et choisie à Pouma.</li>
            <li><strong>La découpe</strong> lui donne sa forme rectangulaire.</li>
            <li><strong>Les carreaux</strong> sont préparés selon votre commande.</li>
            <li><strong>Le mur</strong> prend forme chez vous, sur votre chantier.</li>
          </ol>
        </div>
      </section>

      <section className="band no-top">
        <div className="head">
          <h2>La matière de près</h2>
          <Link to="/realisations">Voir la galerie</Link>
        </div>
        <ul className="strip">
          {materials.slice(0, 3).map((m) => <li key={m.src}><img src={asset(m.src)} alt={m.alt} loading="lazy" width="500" height="400" /></li>)}
        </ul>
      </section>

      <section className="band dark cta">
        <div>
          <h2>Vous êtes un professionnel ?</h2>
          <p>Architectes, décorateurs, entreprises de BTP, promoteurs et magasins de matériaux : NGOCK prépare vos commandes de chantier et vous fournit en gros, pour un mur ou pour tout un programme.</p>
        </div>
        <Link className="btn btn-sand" to="/professionnels">Demander une offre en gros</Link>
      </section>

      <section className="band sand cta">
        <div>
          <h2>Un projet de mur en pierre ?</h2>
          <p>Donnez vos dimensions et recevez une estimation gratuite. Vous l’envoyez ensuite à NGOCK, qui la confirme avec vous.</p>
          <ContactList />
        </div>
        <div className="actions">
          <Link className="btn btn-main" to="/devis">Calculer mon devis</Link>
          <Link className="btn btn-line" to="/contact">Contacter NGOCK</Link>
        </div>
      </section>
    </>
  );
}
