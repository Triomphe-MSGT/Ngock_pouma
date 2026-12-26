import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageSquareText, X } from 'lucide-react';
import { channels, linkProps } from '../data/channels.js';
import { whatsappUrl } from '../utils/whatsapp.js';

const questions = [
  ['Prix', 'je souhaite connaître le prix d’une pierre.'],
  ['Livraison', 'livrez-vous dans ma ville ?'],
  ['Pose', 'j’ai une question sur la pose.'],
  ['Échantillon', 'je souhaite recevoir un échantillon.'],
];

/** Bouton flottant présent sur toutes les pages, avec une barre « devis » sur téléphone. */
export default function ContactButton() {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);
  const { pathname } = useLocation();
  const onQuote = pathname === '/devis';
  const canWrite = Boolean(whatsappUrl());

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    };
    const onPointer = (e) => !root.current?.contains(e.target) && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <div ref={root} className={onQuote ? 'fab' : 'fab fab-bar'}>
      {open && (
        <section id="contact-rapide" className="fab-panel" aria-label="Contacter NGOCK">
          <h2>Une question ?</h2>
          {canWrite && (
            <>
              <p>Choisissez un sujet, le message WhatsApp est déjà écrit.</p>
              <div className="chips">
                {questions.map(([label, text]) => (
                  <a key={label} className="chip" {...linkProps(whatsappUrl(`Bonjour NGOCK, ${text}`))}>{label}</a>
                ))}
              </div>
            </>
          )}
          {channels.length > 0 && (
            <>
              <p className="strong">Ou retrouvez-nous sur</p>
              <div className="fab-links">
                {channels.map((c) => <a key={c.id} {...linkProps(c.href)}>{c.label}</a>)}
              </div>
            </>
          )}
          {!channels.length && (
            <>
              <p>Nos coordonnées seront bientôt affichées ici. En attendant, préparez votre projet : la quantité de pierre se calcule en quelques minutes.</p>
              {!onQuote && <Link className="btn btn-main" to="/devis">Calculer mon devis</Link>}
            </>
          )}
        </section>
      )}
      <div className="fab-row">
        {!onQuote && <Link to="/devis" className="btn btn-main fab-quote">Calculer mon devis</Link>}
        <button ref={trigger} type="button" className="btn btn-dark fab-trigger" aria-expanded={open} aria-controls="contact-rapide" aria-label={open ? 'Fermer' : 'Une question ? Contacter NGOCK'} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" size={22} /> : <MessageSquareText aria-hidden="true" size={22} />}
          <span className="fab-long">{open ? 'Fermer' : 'Une question ?'}</span>
          <span className="fab-short">{open ? 'Fermer' : 'Contact'}</span>
        </button>
      </div>
    </div>
  );
}
