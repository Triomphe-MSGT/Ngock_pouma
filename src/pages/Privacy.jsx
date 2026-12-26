import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';

export default function Privacy() {
  usePage(seo['/confidentialite'], '/confidentialite');
  return (
    <div className="band prose">
      <PageHead title="Confidentialité" />
      <h2>Ce que vous saisissez reste sur votre appareil</h2>
      <p>Le site n’enregistre pas vos informations sur un serveur. Le brouillon de votre devis est gardé par votre navigateur. Si vous refusez les cookies, il disparaît quand vous fermez l’onglet.</p>
      <h2>Quand vous nous écrivez</h2>
      <p>NGOCK reçoit vos informations seulement si vous envoyez vous-même le message préparé, sur WhatsApp ou par e-mail. Ces services appliquent alors leurs propres règles de confidentialité.</p>
      <h2>Cookies</h2>
      <p>Le site dépose un seul cookie, « ngock_consent », qui retient votre choix pendant 6 mois. Si vous acceptez, votre brouillon de devis est aussi gardé sur votre appareil d’une visite à l’autre. Vous pouvez changer d’avis à tout moment avec « Gérer les cookies », en bas de page.</p>
      <h2>Suivi</h2>
      <p>Le site n’utilise ni cookie publicitaire, ni outil de statistiques, ni service tiers.</p>
    </div>
  );
}
