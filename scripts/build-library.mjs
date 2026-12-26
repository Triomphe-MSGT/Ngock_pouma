// Génère src/data/library.generated.js à partir du contenu de public/images/.
// Règle : le premier dossier = la catégorie. Déposez une image dans public/images/<catégorie>/
// (ou créez un nouveau dossier) puis lancez `npm run bibliotheque` (fait aussi par dev et build).
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, extname, basename, relative, sep } from 'node:path';

const root = fileURLToPath(new URL('../public/images/', import.meta.url));
const out = fileURLToPath(new URL('../src/data/library.generated.js', import.meta.url));
const exts = new Set(['.webp', '.jpg', '.jpeg', '.png', '.avif', '.svg']);
// Dossiers / fichiers techniques à ne pas montrer dans la bibliothèque.
const hidden = [/^pierres\//, /^logo\./, /^partage\./, /^projets\/.*-(avant|apres)/];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(root)
  .filter((f) => exts.has(extname(f).toLowerCase()))
  .map((f) => ({ f, rel: relative(root, f).split(sep).join('/') }))
  .filter(({ rel }) => rel.includes('/') && !hidden.some((re) => re.test(rel)))
  .sort((a, b) => a.rel.localeCompare(b.rel, 'fr'));

const images = files.map(({ f, rel }) => ({
  src: `images/${rel}`,
  folder: rel.split('/')[0],
  name: basename(f, extname(f)),
  size: statSync(f).size,
}));

writeFileSync(out, `// FICHIER GÉNÉRÉ par scripts/build-library.mjs : ne pas modifier à la main.\nexport const libraryFiles = ${JSON.stringify(images, null, 2)};\n`);
console.log(`Bibliothèque : ${images.length} images, ${new Set(images.map((i) => i.folder)).size} catégories.`);
