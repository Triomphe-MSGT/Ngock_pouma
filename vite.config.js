import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le référencement (titres, plan du site, robots.txt, balises de partage) est généré après le build
// par scripts/prerender.mjs, à partir de src/data/seo.js.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'apercu' ? './' : '/',
  build: { outDir: mode === 'apercu' ? 'dist-apercu' : 'dist' },
}));
