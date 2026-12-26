import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';
import RequestForm from '../components/RequestForm.jsx';

const offers = [
  ['Architectes', 'Des échantillons et des quantités calculées pour vos plans.'],
  ['Décorateurs', 'Des couleurs et des découpes à associer selon l’ambiance.'],
  ['Entreprises BTP', 'Des commandes préparées pour le chantier.'],
  ['Promoteurs immobiliers', 'Une même pierre pour l’ensemble d’un programme.'],
  ['Magasins de matériaux', 'Une fourniture en gros pour votre rayon.'],
  ['Distributeurs', 'Un partenariat pour proposer NGOCK dans votre ville.'],
];

const fields = [
  { id: 'pro-nom', label: 'Nom et prénom', autoComplete: 'name', error: 'Indiquez votre nom et prénom.' },
  { id: 'pro-entreprise', label: 'Entreprise', autoComplete: 'organization', error: 'Indiquez le nom de votre entreprise.' },
  { id: 'pro-activite', label: 'Activité', options: ['Architecte', 'Décorateur', 'Entreprise BTP', 'Promoteur immobilier', 'Magasin de matériaux', 'Distributeur'] },
  { id: 'pro-demande', label: 'Votre demande', options: ['Fourniture en gros', 'Commande pour un chantier', 'Partenariat de distribution'] },
  { id: 'pro-telephone', label: 'Numéro WhatsApp', type: 'tel', autoComplete: 'tel', error: 'Indiquez votre numéro WhatsApp.' },
  { id: 'pro-ville', label: 'Ville', autoComplete: 'address-level2', error: 'Indiquez votre ville.' },
  { id: 'pro-quantite', label: 'Quantité souhaitée en m²', inputMode: 'decimal', optional: true },
  { id: 'pro-message', label: 'Précisions', multiline: true, optional: true },
];

export default function Professionals() {
  usePage(seo['/professionnels'], '/professionnels');
  return (
    <div className="band">
      <PageHead title="Professionnels et distributeurs">Commandes personnalisées pour vos chantiers et fourniture en gros pour votre commerce.</PageHead>
      <div className="two top">
        <dl className="benefits">{offers.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        <RequestForm intro="Je souhaite une offre professionnelle." fields={fields} submitLabel="Préparer ma demande" />
      </div>
    </div>
  );
}
