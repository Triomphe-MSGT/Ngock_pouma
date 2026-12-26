import { Link } from 'react-router-dom';
import { asset } from '../utils/asset.js';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';

const commitments = [
  ['Une estimation gratuite', 'Vous connaissez la quantité nécessaire avant de commander.'],
  ['Des montants expliqués', 'Chaque frais apparaît sur sa propre ligne. Un prix inconnu est indiqué « Sur devis ».'],
  ['Un devis validé avec vous', 'NGOCK vérifie vos dimensions avant de fixer le prix définitif.'],
  ['Une pierre à voir avant d’acheter', 'Vous pouvez demander un échantillon de la pierre choisie.'],
];

export default function About() {
  usePage(seo['/a-propos'], '/a-propos');
  return (
    <>
      <div className="band">
        <PageHead title="La pierre de Pouma, transformée pour vos murs">NGOCK est une marque camerounaise spécialisée dans le parement mural décoratif en pierre naturelle.</PageHead>
        <div className="two">
          <div className="prose">
            <h2>D’où vient la pierre</h2>
            <p>Elle provient de Pouma, au Cameroun. Grise, noire ou orange : ses couleurs sont naturelles et varient d’une pierre à l’autre.</p>
            <h2>Comment elle est transformée</h2>
            <p>La pierre est découpée en rectangles ou en lamelles fines, de différentes dimensions. Assemblées sur un mur, elles créent un relief qui n’est jamais tout à fait le même.</p>
            <h2>Notre mission</h2>
            <p>Rendre la pierre naturelle camerounaise accessible aux particuliers comme aux professionnels : au mètre carré, sur commande ou en gros.</p>
          </div>
          <img className="tall" src={asset('images/photos/panneau-lamelles.webp')} alt="Panneau de lamelles de pierre aux tons gris, beige et ocre" width="450" height="660" />
        </div>
      </div>
      <section className="band sand">
        <h2>Nos engagements</h2>
        <dl className="benefits columns">{commitments.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        <Link className="btn btn-main" to="/devis">Calculer mon devis</Link>
      </section>
    </>
  );
}
