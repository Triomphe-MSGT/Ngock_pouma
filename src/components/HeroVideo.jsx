import { useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { site } from '../data/site.js';
import { asset } from '../utils/asset.js';

/** Image de couverture ; le bouton vidéo n'existe que si heroVideo est renseigné. */
export default function HeroVideo() {
  const dialog = useRef(null);
  const video = useRef(null);
  const [failed, setFailed] = useState(false);
  const open = () => {
    dialog.current.showModal();
    video.current?.play().catch(() => {});
  };
  return (
    <div className="hero-media">
      <img src={asset(site.heroImage)} alt="Maison dont les piliers et le soubassement sont habillés de pierre naturelle orange" width="1200" height="720" fetchPriority="high" />
      {site.heroVideo && (
        <>
          <button type="button" className="btn btn-sand hero-play" onClick={open}><Play aria-hidden="true" size={22} />Voir la vidéo</button>
          <dialog ref={dialog} className="video" aria-label="Vidéo de présentation" onClose={() => video.current?.pause()}>
            <button type="button" className="btn btn-dark" onClick={() => dialog.current.close()}><X aria-hidden="true" size={20} />Fermer</button>
            {failed
              ? <p className="video-error">La vidéo n’est pas encore disponible. Revenez bientôt.</p>
              : <video ref={video} src={asset(site.heroVideo)} poster={asset(site.heroImage)} controls playsInline preload="none" onError={() => setFailed(true)} />}
          </dialog>
        </>
      )}
    </div>
  );
}
