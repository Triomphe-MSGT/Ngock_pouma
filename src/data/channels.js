import { site } from './site.js';
import { whatsappUrl } from '../utils/whatsapp.js';

/** Moyens de contact réellement renseignés dans site.js. */
export const channels = [
  { id: 'whatsapp', label: 'WhatsApp', value: site.WHATSAPP_NUMBER && `+${site.WHATSAPP_NUMBER.replace(/\D/g, '')}`, href: whatsappUrl('Bonjour NGOCK,') },
  { id: 'phone', label: 'Appeler', value: site.phone, href: site.phone && `tel:${site.phone.replace(/[^\d+]/g, '')}` },
  { id: 'email', label: 'E-mail', value: site.email, href: site.email && `mailto:${site.email}` },
  { id: 'facebook', label: 'Facebook', value: 'Facebook', href: site.facebook },
  { id: 'instagram', label: 'Instagram', value: 'Instagram', href: site.instagram },
  { id: 'tiktok', label: 'TikTok', value: 'TikTok', href: site.tiktok },
].filter((c) => c.href);

export const linkProps = (href) => (/^https?:/.test(href) ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href });
