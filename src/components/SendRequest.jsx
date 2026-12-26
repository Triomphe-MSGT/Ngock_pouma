import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { site } from '../data/site.js';
import { whatsappUrl } from '../utils/whatsapp.js';
import { linkProps } from '../data/channels.js';

/**
 * Transmet un message préparé : WhatsApp d'abord, e-mail à défaut, copie sinon.
 * Rien n'est envoyé sans l'action du client dans WhatsApp ou sa messagerie.
 */
export default function SendRequest({ message, label, photos = false }) {
  const [copied, setCopied] = useState('');
  const url = whatsappUrl(message);
  const mail = !url && site.email ? `mailto:${site.email}?subject=${encodeURIComponent('Demande depuis le site NGOCK')}&body=${encodeURIComponent(message)}` : '';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied('Message copié.');
    } catch {
      setCopied('La copie automatique n’a pas fonctionné. Sélectionnez le texte du message ci-dessous.');
    }
  };

  return (
    <div className="send">
      {url && (
        <>
          <a className="btn btn-main" {...linkProps(url)}><MessageCircle aria-hidden="true" size={20} />{label}</a>
          <p>WhatsApp s’ouvre avec votre message. Votre demande part quand vous appuyez sur Envoyer.{photos && ' Joignez ensuite vos photos dans la conversation.'}</p>
        </>
      )}
      {mail && (
        <>
          <a className="btn btn-main" href={mail}>Envoyer par e-mail</a>
          <p>Votre messagerie s’ouvre avec le message. Il part quand vous l’envoyez.{photos && ' Ajoutez vos photos en pièces jointes.'}</p>
        </>
      )}
      {!url && !mail && <p>Le numéro WhatsApp de NGOCK sera bientôt affiché ici. Copiez votre message pour le garder.</p>}
      <button type="button" className="btn btn-line" onClick={copy}>Copier le message</button>
      <p role="status" className="status">{copied}</p>
      <details open={Boolean(copied) && !copied.startsWith('Message')}>
        <summary>Voir le message</summary>
        <pre>{message}</pre>
      </details>
    </div>
  );
}
