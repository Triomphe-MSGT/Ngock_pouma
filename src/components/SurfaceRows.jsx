import { X } from 'lucide-react';

const fields = [
  ['length', 'Longueur (m)', 'decimal'],
  ['height', 'Hauteur (m)', 'decimal'],
  ['count', 'Nombre', 'numeric'],
];

/** Lignes de murs ou d'ouvertures. Les erreurs s'affichent après la sortie du champ. */
export default function SurfaceRows({ kind, label, rows, errors, showAll, onChange }) {
  const update = (id, patch) => onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  return rows.map((row, index) => {
    const visible = fields.filter(([key]) => errors[index]?.[key] && (showAll || row.touched?.[key]));
    const errorId = `${kind}-${row.id}-erreur`;
    return (
      <fieldset key={row.id} className="surface">
        <legend>{label} {index + 1}</legend>
        <div className="surface-row">
          {fields.map(([key, text, mode]) => {
            const id = `${kind}-${row.id}-${key}`;
            return (
              <div key={key} className="field">
                <label htmlFor={id}>{text}</label>
                <input
                  id={id}
                  inputMode={mode}
                  autoComplete="off"
                  value={row[key]}
                  aria-invalid={visible.some(([k]) => k === key) || undefined}
                  aria-describedby={visible.length ? errorId : undefined}
                  onChange={(e) => update(row.id, { [key]: e.target.value })}
                  onBlur={() => row[key] !== '' && update(row.id, { touched: { ...row.touched, [key]: true } })}
                />
              </div>
            );
          })}
          <button type="button" className="btn btn-line icon" aria-label={`Retirer ${label.toLowerCase()} ${index + 1}`} onClick={() => onChange(rows.filter((r) => r.id !== row.id))}>
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        {visible.length > 0 && <p className="error" id={errorId}>{visible.map(([key]) => errors[index][key]).join(' ')}</p>}
      </fieldset>
    );
  });
}
