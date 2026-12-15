// @ts-check
import { defineConfig } from 'astro/config';

// dolabst.de läuft weiter auf GitHub Pages (Domain per public/CNAME).
// Alle Adressen enden mit Schrägstrich und liegen als ordner/index.html vor,
// genau wie bisher – die App-Store-Links von FullOut und RIVET zeigen darauf.
export default defineConfig({
  site: 'https://dolabst.de',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: false,
  devToolbar: { enabled: false },
});
