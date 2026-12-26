import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffects } from './hooks/useEffects.js';
import CookieBanner from './components/CookieBanner.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ContactButton from './components/ContactButton.jsx';
import Home from './pages/Home.jsx';
import Library from './pages/Library.jsx';
import Search from './pages/Search.jsx';
import Products from './pages/Products.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Applications from './pages/Applications.jsx';
import Realisations from './pages/Realisations.jsx';
import Professionals from './pages/Professionals.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Quote from './pages/Quote.jsx';
import Privacy from './pages/Privacy.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const { pathname } = useLocation();
  // Accolades nécessaires : scrollTo renvoie une promesse dans les navigateurs récents.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffects(pathname);

  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <Navbar key={pathname} />
      <main id="contenu" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produits" element={<Products />} />
          <Route path="/produits/:slug" element={<ProductDetails />} />
          <Route path="/bibliotheque" element={<Library />} />
          <Route path="/recherche" element={<Search />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/realisations" element={<Realisations />} />
          <Route path="/professionnels" element={<Professionals />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/devis" element={<Quote />} />
          <Route path="/confidentialite" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
      <ContactButton key={`contact-${pathname}`} />
    </>
  );
}
