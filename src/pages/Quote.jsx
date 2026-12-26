import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { pricing } from '../data/pricing.js';
import { clientTypes, quoteApplications } from '../data/applications.js';
import { defaultStone, sanitizeStone, stoneId, stoneLabels, stoneName, wallImage } from '../data/stones.js';
import { computeQuote, computeSurface } from '../utils/calculator.js';
import { formatArea, formatFCFA } from '../utils/format.js';
import { buildQuoteMessage, buildSampleMessage } from '../utils/whatsapp.js';
import { createQuoteReference } from '../utils/quoteReference.js';
import { isFilled, isPhone } from '../utils/validation.js';
import { asset } from '../utils/asset.js';
import { useDraft } from '../hooks/useDraft.js';
import { usePage } from '../hooks/usePage.js';
import { seo } from '../data/seo.js';
import PageHead from '../components/PageHead.jsx';
import StonePicker from '../components/StonePicker.jsx';
import SurfaceRows from '../components/SurfaceRows.jsx';
import QuoteSummary from '../components/QuoteSummary.jsx';
import SendRequest from '../components/SendRequest.jsx';
import Field from '../components/Field.jsx';

const emptyRow = (id) => ({ id, length: '', height: '', count: '1' });
const initial = {
  stone: defaultStone,
  walls: [emptyRow(1)],
  openings: [],
  nextId: 2,
  application: quoteApplications[0],
  city: '',
  zoneId: '',
  description: '',
  name: '',
  phone: '',
  type: clientTypes[0],
  reference: '',
};

const checks = {
  city: (v) => (isFilled(v) ? '' : 'Indiquez la ville du chantier.'),
  name: (v) => (isFilled(v) ? '' : 'Indiquez votre nom et prénom.'),
  phone: (v) => (!isFilled(v) ? 'Indiquez votre numéro WhatsApp.' : isPhone(v) ? '' : 'Indiquez un numéro complet, par exemple +237 suivi de votre numéro.'),
};

export default function Quote() {
  usePage(seo['/devis'], '/devis');
  const [params] = useSearchParams();
  const [draft, setDraft] = useDraft('ngock-devis', initial);
  const [touched, setTouched] = useState({});
  const [showAll, setShowAll] = useState(false);
  const [sample, setSample] = useState(false);
  const [done, setDone] = useState(false);
  const title = useRef(null);

  // Un lien « couleur » ou « découpe » du catalogue préremplit la pierre.
  useEffect(() => {
    setDraft((d) => ({
      ...d,
      stone: sanitizeStone({ ...d.stone, ...(params.get('couleur') && { color: params.get('couleur') }), ...(params.get('decoupe') && { cut: params.get('decoupe') }), ...(params.get('texture') && { texture: params.get('texture') }) }),
    }));
  }, [params, setDraft]);

  useEffect(() => {
    if (!done) return;
    window.scrollTo(0, 0);
    title.current?.focus();
  }, [done]);

  const stone = sanitizeStone(draft.stone);
  const labels = stoneLabels(stone);
  const surface = useMemo(() => computeSurface(draft.walls, draft.openings), [draft.walls, draft.openings]);
  const quote = computeQuote({ netArea: surface.net, productId: stoneId(stone), zoneId: draft.zoneId, pricing });

  const set = (key) => (value) => setDraft((d) => ({ ...d, [key]: value }));
  const errorOf = (key) => checks[key](draft[key]);
  const field = (key) => ({
    id: key,
    value: draft[key],
    onChange: set(key),
    ...(checks[key] && {
      error: touched[key] || showAll ? errorOf(key) : '',
      onBlur: () => isFilled(draft[key]) && setTouched((t) => ({ ...t, [key]: true })),
    }),
  });
  const addRow = (key) => {
    setDraft((d) => ({ ...d, nextId: d.nextId + 1, [key]: [...d[key], emptyRow(d.nextId)] }));
  };

  const submit = (e) => {
    e.preventDefault();
    setShowAll(true);
    const invalidRow = (rows, errors, kind) => {
      const i = errors.findIndex((x) => Object.keys(x).length);
      return i < 0 ? '' : `${kind}-${rows[i].id}-${Object.keys(errors[i])[0]}`;
    };
    const target =
      invalidRow(draft.walls, surface.wallErrors, 'mur') ||
      invalidRow(draft.openings, surface.openingErrors, 'ouverture') ||
      (!surface.valid && 'ajouter-mur') ||
      ['city', 'name', 'phone'].find(errorOf);
    if (target) {
      document.getElementById(target)?.focus();
      return;
    }
    setDraft((d) => ({ ...d, reference: d.reference || createQuoteReference() }));
    setDone(true);
  };

  if (done) {
    const message = buildQuoteMessage({
      reference: draft.reference,
      client: { name: draft.name.trim(), phone: draft.phone.trim(), type: draft.type },
      project: { ...labels, application: draft.application, city: draft.city.trim(), description: draft.description.trim() },
      quote,
    });
    return (
      <div className="band narrow">
        <header className="page-head">
          <h1 ref={title} tabIndex={-1}>Votre demande est prête</h1>
          <p>Vérifiez le récapitulatif, puis transmettez-le à NGOCK.</p>
        </header>
        <figure className="recap-photo">
          <img src={asset(wallImage(stone))} alt={`Pierre choisie : ${stoneName(stone)}`} width="1200" height="720" />
          <figcaption>Votre pierre : {stoneName(stone)}</figcaption>
        </figure>
        <div className="panel">
          <QuoteSummary
            quote={quote}
            surface={surface}
            wasteRate={pricing.wasteRate}
            rows={[
              ['Référence', draft.reference],
              ['Nom', draft.name],
              ['WhatsApp', draft.phone],
              ['Type de client', draft.type],
              ['Couleur', labels.color],
              ['Texture', labels.texture],
              ['Découpe', labels.cut],
              ['Application', draft.application],
              ['Ville du chantier', draft.city],
              ...(draft.description.trim() ? [['Description', draft.description]] : []),
            ]}
          />
          <p>Estimation indicative, sous réserve de validation par NGOCK.</p>
        </div>
        <SendRequest message={message} label="Envoyer ma demande sur WhatsApp" photos />
        <button type="button" className="btn btn-line" onClick={() => setDone(false)}>Modifier mon projet</button>
      </div>
    );
  }

  return (
    <div className="band">
      <PageHead title="Calculer mon devis">Composez votre pierre, donnez vos dimensions. L’estimation est gratuite et NGOCK la confirme avec vous.</PageHead>
      <form onSubmit={submit} noValidate>
        <section aria-labelledby="etape-pierre">
          <h2 id="etape-pierre">1. Votre pierre</h2>
          <StonePicker stone={stone} onChange={set('stone')}>
            <p className="price"><span>Prix au m²</span><strong aria-live="polite">{formatFCFA(quote.unitPrice)}</strong></p>
            <button type="button" className="btn btn-line" aria-expanded={sample} onClick={() => setSample(!sample)}>Demander un échantillon</button>
          </StonePicker>
          {sample && (
            <div className="panel sample">
              <h3>Votre demande d’échantillon</h3>
              <p>{stoneName(stone)}. NGOCK vous confirmera le prix et la livraison de l’échantillon.</p>
              <SendRequest message={buildSampleMessage(labels)} label="Demander sur WhatsApp" />
            </div>
          )}
        </section>

        <div className="quote">
          <div className="quote-form">
            <section aria-labelledby="etape-murs">
              <h2 id="etape-murs">2. Vos murs</h2>
              <SurfaceRows kind="mur" label="Surface" rows={draft.walls} errors={surface.wallErrors} showAll={showAll} onChange={set('walls')} />
              <SurfaceRows kind="ouverture" label="Ouverture" rows={draft.openings} errors={surface.openingErrors} showAll={showAll} onChange={set('openings')} />
              <div className="actions">
                <button id="ajouter-mur" type="button" className="btn btn-line" onClick={() => addRow('walls')}>Ajouter une surface</button>
                <button type="button" className="btn btn-line" onClick={() => addRow('openings')}>Déduire une porte ou une fenêtre</button>
              </div>
            </section>

            <section aria-labelledby="etape-projet">
              <h2 id="etape-projet">3. Votre projet</h2>
              <div className="fields">
                <Field label="Application" options={quoteApplications} {...field('application')} />
                <Field label="Ville du chantier" autoComplete="address-level2" {...field('city')} />
                {pricing.deliveryZones.length > 0 && (
                  <div className="field">
                    <label htmlFor="zone">Zone de livraison</label>
                    <select id="zone" value={draft.zoneId} onChange={(e) => set('zoneId')(e.target.value)}>
                      <option value="">Sur devis</option>
                      {pricing.deliveryZones.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}
                    </select>
                  </div>
                )}
              </div>
              <Field label="Description du projet" multiline optional maxLength={1000} {...field('description')} />
              <p className="note">Vous pourrez joindre vos photos dans la conversation WhatsApp.</p>
            </section>

            <section aria-labelledby="etape-contact">
              <h2 id="etape-contact">4. Vos coordonnées</h2>
              <div className="fields">
                <Field label="Nom et prénom" autoComplete="name" {...field('name')} />
                <Field label="Numéro WhatsApp" type="tel" autoComplete="tel" {...field('phone')} />
                <Field label="Vous êtes" options={clientTypes} {...field('type')} />
              </div>
            </section>
          </div>

          <aside className="panel estimate" aria-label="Votre estimation">
            <h2>Votre estimation</h2>
            <figure>
              <img src={asset(wallImage(stone))} alt="" width="1200" height="720" />
              <figcaption>{stoneName(stone)}</figcaption>
            </figure>
            <div aria-live="polite">
              {surface.valid ? (
                <>
                  <p>Quantité à commander</p>
                  <p className="big">{formatArea(quote.quantity)}</p>
                  <QuoteSummary quote={quote} surface={surface} wasteRate={pricing.wasteRate} />
                </>
              ) : (
                <p>Saisissez la longueur et la hauteur de vos murs pour voir la quantité de pierre.</p>
              )}
              {showAll && !surface.valid && <p className="error">{surface.error}</p>}
            </div>
            <button className="btn btn-main">Voir mon récapitulatif</button>
          </aside>
        </div>
      </form>
    </div>
  );
}
