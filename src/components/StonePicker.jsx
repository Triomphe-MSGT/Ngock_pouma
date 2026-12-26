import { useState } from 'react';
import { colors, cuts, sceneImage, stoneImage, stoneName, textures, wallImage } from '../data/stones.js';
import { asset } from '../utils/asset.js';

const views = [
  { id: 'pierre', label: 'Pierre de près' },
  { id: 'salon', label: 'Salon' },
  { id: 'facade', label: 'Façade' },
];

function Choice({ legend, name, items, value, onChange, thumb }) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      <div className={thumb ? 'choice-thumbs' : 'chips'}>
        {items.map((item) => (
          <label key={item.id} className={thumb ? 'thumb' : 'chip'}>
            <input type="radio" name={name} value={item.id} checked={value === item.id} onChange={() => onChange(item.id)} />
            {thumb && <img src={asset(thumb(item.id))} alt="" width="320" height="144" />}
            <span>{item.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Choix couleur + texture + découpe, avec aperçu composé de vraies photos de pierre. */
export default function StonePicker({ stone, onChange, children }) {
  const [view, setView] = useState('pierre');
  const set = (key) => (value) => onChange({ ...stone, [key]: value });
  const texture = textures.find((t) => t.id === stone.texture);
  const cut = cuts.find((c) => c.id === stone.cut);
  const scenePhoto = sceneImage(view, stone.color);
  const shown = scenePhoto || wallImage(stone);
  const sceneLabel = views.find((v) => v.id === view).label;

  return (
    <div className="picker">
      <div className="picker-view">
        <div className="stage">
          <img key={shown} src={asset(shown)} alt={scenePhoto ? `${sceneLabel} avec un mur de pierre : ${stoneName(stone)}` : `Mur de pierre : ${stoneName(stone)}`} width="1200" height="720" />
        </div>
        <div className="picker-caption">
          <Choice legend="Voir la pierre sur" name="vue" items={views} value={view} onChange={setView} />
          <p>
            {view !== 'pierre' && !scenePhoto
              ? `Pas encore de photo en situation pour cette couleur : voici la pierre de près.`
              : 'Images d’illustration : chaque pierre a ses propres nuances.'}
            {cut && !cut.photographed && ` Les photos montrent la découpe rectangulaire : demandez des photos de la découpe ${cut.label.toLowerCase()} à NGOCK.`}
            {texture && !texture.photographed && ` La photo montre la texture éclatée : demandez une photo de la texture ${texture.label.toLowerCase()} à NGOCK.`}
          </p>
        </div>
      </div>
      <div className="picker-options">
        <Choice legend="Couleur" name="couleur" items={colors} value={stone.color} onChange={set('color')} thumb={stoneImage} />
        <Choice legend="Texture" name="texture" items={textures} value={stone.texture} onChange={set('texture')} />
        <Choice legend="Découpe" name="decoupe" items={cuts} value={stone.cut} onChange={set('cut')} />
        {children}
      </div>
    </div>
  );
}
