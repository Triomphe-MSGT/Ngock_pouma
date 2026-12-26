import { useState } from 'react';
import Field from './Field.jsx';
import SendRequest from './SendRequest.jsx';
import { buildRequestMessage } from '../utils/whatsapp.js';
import { isFilled, isPhone } from '../utils/validation.js';

/**
 * Formulaire commercial générique.
 * fields : [{ id, label, options?, multiline?, optional?, type?, error? }]
 */
export default function RequestForm({ intro, fields, submitLabel }) {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.id, f.options?.[0] ?? ''])));
  const [touched, setTouched] = useState({});
  const [message, setMessage] = useState('');

  const errorOf = (f) => {
    const value = values[f.id];
    if (!isFilled(value)) return f.optional ? '' : f.error;
    if (f.type === 'tel' && !isPhone(value)) return 'Indiquez un numéro complet, par exemple +237 suivi de votre numéro.';
    return '';
  };

  const submit = (e) => {
    e.preventDefault();
    const firstInvalid = fields.find(errorOf);
    setTouched(Object.fromEntries(fields.map((f) => [f.id, true])));
    if (firstInvalid) {
      document.getElementById(firstInvalid.id)?.focus();
      return;
    }
    setMessage(buildRequestMessage(intro, fields.map((f) => [f.label, values[f.id].trim()])));
  };

  if (message) {
    return (
      <div className="panel" role="region" aria-label="Votre message">
        <h2>Votre message est prêt</h2>
        <SendRequest message={message} label="Envoyer sur WhatsApp" photos />
        <button type="button" className="link" onClick={() => setMessage('')}>Modifier mes informations</button>
      </div>
    );
  }

  return (
    <form className="panel form" onSubmit={submit} noValidate>
      {fields.map(({ error, ...f }) => (
        <Field
          key={f.id}
          {...f}
          value={values[f.id]}
          error={touched[f.id] ? errorOf({ ...f, error }) : ''}
          onBlur={() => isFilled(values[f.id]) && setTouched((t) => ({ ...t, [f.id]: true }))}
          onChange={(value) => setValues((v) => ({ ...v, [f.id]: value }))}
        />
      ))}
      <button className="btn btn-main">{submitLabel}</button>
    </form>
  );
}
