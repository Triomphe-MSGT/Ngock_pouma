import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { navLinks } from './Navbar.jsx';
import { asset } from '../utils/asset.js';
import { reopenConsent } from '../utils/consent.js';
import ContactList from './ContactList.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <img className="footer-logo" src={asset('images/logo.webp')} alt="NGOCK" width="506" height="425" loading="lazy" />
        <p>{site.slogan}</p>
      </div>
      <nav aria-label="Pied de page">
        {navLinks.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
        <Link to="/devis">Calculer mon devis</Link>
        <Link to="/confidentialite">Confidentialité</Link>
        <button type="button" className="link" onClick={reopenConsent}>Gérer les cookies</button>
      </nav>
      <ContactList />
      <p className="footer-end">© {new Date().getFullYear()} NGOCK. Pierre naturelle de Pouma, Cameroun.</p>
    </footer>
  );
}
