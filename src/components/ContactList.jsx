import { channels, linkProps } from '../data/channels.js';
import { site } from '../data/site.js';

export default function ContactList() {
  if (!channels.length && !site.address) return null;
  return (
    <ul className="contact-list">
      {channels.map((c) => (
        <li key={c.id}><a {...linkProps(c.href)}>{c.label === c.value ? c.label : `${c.label} : ${c.value}`}</a></li>
      ))}
      {site.address && <li>{site.address}</li>}
    </ul>
  );
}
