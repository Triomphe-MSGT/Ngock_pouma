/** Champ avec libellé visible et erreur reliée pour les lecteurs d'écran. */
export default function Field({ id, label, error, options, multiline, optional, onChange, ...props }) {
  const shared = {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-erreur` : undefined,
    onChange: (e) => onChange(e.target.value),
    ...props,
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && ' (facultatif)'}</label>
      {options ? (
        <select {...shared}>{options.map((o) => <option key={o} value={o}>{o}</option>)}</select>
      ) : multiline ? (
        <textarea rows={4} {...shared} />
      ) : (
        <input {...shared} />
      )}
      {error && <p className="error" id={`${id}-erreur`}>{error}</p>}
    </div>
  );
}
