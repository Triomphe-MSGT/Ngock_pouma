import { Link } from 'react-router-dom';
import { setConsent, useConsent } from '../utils/consent.js';

export default function CookieBanner() {
  const state = useConsent();
  if (state !== 'inconnu' && state !== 'ouvert') return null;
  return (
    <section className="cookies" aria-labelledby="cookies-titre">
      <h2 id="cookies-titre">Cookies</h2>
      <p>Un seul petit cookie, sans publicité ni suivi : il permet de garder votre devis en mémoire d’une visite à l’autre. <Link to="/confidentialite">En savoir plus</Link></p>
      <div className="actions">
        <button type="button" className="btn btn-main" onClick={() => setConsent('oui')}>Accepter</button>
        <button type="button" className="btn btn-line" onClick={() => setConsent('non')}>Refuser</button>
      </div>
    </section>
  );
}
