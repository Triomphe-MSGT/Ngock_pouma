// Après `vite build` : crée une page HTML par adresse (titre, description, partage, données structurées),
// plus sitemap.xml et robots.txt. Les moteurs de recherche et les aperçus WhatsApp/Facebook
// lisent le HTML sans exécuter le JavaScript : sans cette étape, toutes les pages auraient le même titre.
// Adresse publique : variable VITE_SITE_URL (ex. https://www.ngock.com), sans « / » final.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { allRoutes, fullTitle, metaFor } from '../src/data/seo.js';
import { site } from '../src/data/site.js';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE_URL = (process.env.VITE_SITE_URL || (vercelHost ? `https://${vercelHost}` : '')).replace(/\/$/, '');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (html, selector, value) => html.replace(selector, (_, a, b) => `${a}${esc(value)}${b}`);

const socials = [site.facebook, site.instagram, site.tiktok].filter(Boolean);
const orgData = SITE_URL && {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description: 'Parements muraux en pierre naturelle de Pouma, au Cameroun.',
  areaServed: 'CM',
  ...(site.email && { email: site.email }),
  ...(site.WHATSAPP_NUMBER && { telephone: `+${site.WHATSAPP_NUMBER}` }),
  ...(socials.length && { sameAs: socials }),
};

function render(path) {
  const meta = metaFor(path);
  const title = fullTitle(meta);
  let html = template;
  html = html.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  html = attr(html, /(<meta name="description" content=")[^"]*(")/, meta.description);
  html = attr(html, /(<meta property="og:title" content=")[^"]*(")/, title);
  html = attr(html, /(<meta property="og:description" content=")[^"]*(")/, meta.description);
  html = attr(html, /(<meta name="robots" content=")[^"]*(")/, meta.noindex ? 'noindex, follow' : 'index, follow');
  if (SITE_URL) {
    const url = SITE_URL + (path === '/' ? '/' : path);
    html = attr(html, /(<link rel="canonical" href=")[^"]*(")/, url);
    html = attr(html, /(<meta property="og:url" content=")[^"]*(")/, url);
    html = attr(html, /(<meta property="og:image" content=")[^"]*(")/, `${SITE_URL}/images/partage.jpg`);
    html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(orgData)}</script>\n  </head>`);
  } else {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:(url|image(:width|:height)?)"[^>]*>/g, '');
  }
  // Contenu lisible sans JavaScript.
  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    <noscript><h1>${esc(meta.title)}</h1><p>${esc(meta.description)}</p></noscript>`);
  return html;
}

const routes = allRoutes();
for (const path of routes) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(path));
}

const indexable = routes.filter((p) => !metaFor(p).noindex);
const today = new Date().toISOString().slice(0, 10);
if (SITE_URL) {
  const urls = indexable.map((p) => `  <url><loc>${SITE_URL}${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod></url>`).join('\n');
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
const disallow = routes.filter((p) => metaFor(p).noindex).map((p) => `Disallow: ${p}`);
writeFileSync(join(dist, 'robots.txt'), ['User-agent: *', 'Allow: /', ...disallow, ...(SITE_URL ? [`Sitemap: ${SITE_URL}/sitemap.xml`] : [])].join('\n') + '\n');

console.log(`SEO : ${routes.length} pages générées${SITE_URL ? ', sitemap.xml créé' : ' (VITE_SITE_URL absent : pas de sitemap ni d’adresse canonique)'}.`);
