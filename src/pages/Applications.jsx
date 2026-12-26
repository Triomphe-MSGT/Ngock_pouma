import { Link } from 'react-router-dom';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';
import ApplicationGrid from '../components/ApplicationGrid.jsx';

export default function Applications() {
  usePage(seo['/applications'], '/applications');
  return (
    <>
      <div className="band">
        <PageHead title="Où poser la pierre">Le parement NGOCK habille les murs, à l’intérieur comme à l’extérieur.</PageHead>
        <ApplicationGrid level="h2" />
        <p className="note">Ces images montrent la matière et des idées de pose. Ce ne sont pas des chantiers réalisés par NGOCK.</p>
      </div>
      <section className="band dark cta">
        <div>
          <h2>Essayez la pierre sur un mur</h2>
          <p>Le simulateur montre votre pierre dans un salon ou sur une façade, puis calcule la quantité à commander.</p>
        </div>
        <Link className="btn btn-sand" to="/devis">Essayer le simulateur</Link>
      </section>
    </>
  );
}
