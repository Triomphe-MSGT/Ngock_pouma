import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { asset } from '../utils/asset.js';

export const navLinks = [
  ['/produits', 'Produits'],
  ['/applications', 'Applications'],
  ['/realisations', 'Réalisations'],
  ['/bibliotheque', 'Bibliothèque'],
  ['/professionnels', 'Professionnels'],
  ['/a-propos', 'À propos'],
  ['/contact', 'Contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <Link to="/" className="logo" aria-label="NGOCK, accueil"><img src={asset('images/logo.webp')} alt="NGOCK, l’art de la pose de pierre naturelle" width="506" height="425" /></Link>
      <button type="button" className="btn btn-line nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        {open ? 'Fermer' : 'Menu'}
      </button>
      <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label="Navigation principale">
        {navLinks.map(([to, label]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
        ))}
        <Link to="/recherche" className="btn btn-line search-link" onClick={() => setOpen(false)}><Search aria-hidden="true" size={20} /><span className="search-label">Rechercher</span></Link>
        <Link to="/devis" className="btn btn-main" onClick={() => setOpen(false)}>Calculer mon devis</Link>
      </nav>
    </header>
  );
}
