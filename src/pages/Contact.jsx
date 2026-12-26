import { Link } from 'react-router-dom';
import { channels } from '../data/channels.js';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';
import ContactList from '../components/ContactList.jsx';
import RequestForm from '../components/RequestForm.jsx';

const fields = [
  { id: 'nom', label: 'Nom et prénom', autoComplete: 'name', error: 'Indiquez votre nom et prénom.' },
  { id: 'telephone', label: 'Numéro WhatsApp', type: 'tel', autoComplete: 'tel', error: 'Indiquez votre numéro WhatsApp.' },
  { id: 'sujet', label: 'Sujet', options: ['Prix', 'Livraison', 'Pose', 'Échantillon', 'Autre question'] },
  { id: 'message', label: 'Message', multiline: true, error: 'Écrivez votre question.' },
];

export default function Contact() {
  usePage(seo['/contact'], '/contact');
  return (
    <div className="band">
      <PageHead title="Contacter NGOCK">Une question sur une pierre, une livraison ou la pose ? Écrivez-nous.</PageHead>
      <div className="two top">
        <div className="prose">
          <h2>Nous joindre</h2>
          {channels.length ? <ContactList /> : <p>Nos coordonnées seront bientôt affichées ici.</p>}
          <h2>Après votre demande</h2>
          <ol className="steps">
            <li>NGOCK vérifie vos informations avec vous.</li>
            <li>Vous recevez le devis définitif et les modalités de paiement.</li>
            <li>Vous payez par le moyen convenu et envoyez la preuve de paiement.</li>
            <li>NGOCK confirme la réception et prépare votre commande.</li>
          </ol>
          <p>Aucun paiement ne se fait sur ce site. NGOCK ne vous demandera jamais votre code secret ni votre mot de passe.</p>
          <p>Vous connaissez déjà vos dimensions ? <Link to="/devis">Calculez votre devis</Link>.</p>
        </div>
        <RequestForm intro="J’ai une question." fields={fields} submitLabel="Préparer mon message" />
      </div>
    </div>
  );
}
