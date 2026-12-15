// Übernimmt den freigegebenen Startseiten-Entwurf (eine einzelne HTML-Datei) in die Astro-Seite.
// Aufruf: node werkzeuge/startseite-uebernehmen.mjs <entwurf.html>
// Ergebnis: src/styles/start.css und src/inhalte/startseite.html (Kopf bis Fuß, ohne Entwurfsleiste),
// eingebettete Bilder werden durch die echten Dateien unter public/ ersetzt.
import { readFileSync, writeFileSync } from 'node:fs';

const datei = process.argv[2];
if (!datei) { console.error('Pfad zum Entwurf fehlt'); process.exit(1); }
let html = readFileSync(datei, 'utf8');

const css = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n')
  .replace(/^\.probe\{[^}]*\}/gm, '').replace(/\.probe\{[^}]*\}/g, '');

let koerper = html.slice(html.indexOf('<header'), html.lastIndexOf('</body>'));
koerper = koerper.replace(/<p class="probe">[\s\S]*?<\/p>\s*/, '');

// Eingebettete Bilder -> Dateien
const APPS = { fullout: '/fullout/symbol.png', rivet: '/rivet/symbol.png', wakedeal: '/wakedeal/symbol.svg' };
koerper = koerper.replace(/<img([^>]*?)src="data:[^"]*"([^>]*)>/g, (alles, vor, nach, pos, ganz) => {
  const attr = vor + nach;
  let ziel;
  if (/class="[^"]*\bl-h\b/.test(attr)) ziel = '/logo/dolabst-logo-hell.svg';
  else if (/class="[^"]*\bl-d\b/.test(attr)) ziel = '/logo/dolabst-logo-dunkel.svg';
  else {
    const k = attr.match(/\bi-(fullout|rivet|wakedeal)\b/);
    const danach = ganz.slice(pos + alles.length, pos + alles.length + 300);
    const davor = ganz.slice(Math.max(0, pos - 200), pos);
    const n = k?.[1] || davor.match(/a-(fullout|rivet|wakedeal)\b[^<]*$/)?.[1]
      || danach.match(/(FullOut|RIVET|WakeDeal)/)?.[1]?.toLowerCase();
    ziel = APPS[n];
  }
  if (!ziel) throw new Error('Unbekanntes eingebettetes Bild: ' + attr);
  return `<img${vor}src="${ziel}"${nach}>`;
});
if (/data:/.test(koerper)) throw new Error('Es sind noch eingebettete Daten übrig');

// Links auf die eigene Domain relativ machen, Platzhalter-Links auf echte Seiten
// Entwurfsdateien der Unterseiten -> echte Adressen (Kundenbereich bleibt unter /briefing/)
const SEITEN = { 'index.html': '/', 'impressum.html': '/impressum/', 'datenschutz.html': '/datenschutz/',
  'app-datenschutz.html': '/privacy/', 'kundenbereich.html': '/briefing/' };
koerper = koerper.replace(/href="([a-z-]+\.html)(#[^"]*)?"/g, (a, d, anker = '') => {
  if (!SEITEN[d]) throw new Error('Unbekannte Entwurfsseite: ' + d);
  return `href="${SEITEN[d]}${anker}"`;
});
koerper = koerper.replace(/href="https:\/\/dolabst\.de\//g, 'href="/')
  .replace(/<a href="#">Datenschutz<\/a>/g, '<a href="/datenschutz/">Datenschutz</a>')
  .replace(/<a class="logo" href="#"/g, '<a class="logo" href="/"');
const rest = koerper.match(/href="#"/g);
if (rest) throw new Error(`${rest.length} Platzhalter-Link(s) ohne Ziel`);
if (/https?:\/\/(?!dolabst\.de)/.test(koerper.replace(/mailto:[^"]*/g, ''))) console.warn('Achtung: externer Link in der Startseite');

writeFileSync(new URL('../src/styles/start.css', import.meta.url), css.trim() + '\n');
writeFileSync(new URL('../src/inhalte/startseite.html', import.meta.url), koerper.trim() + '\n');
console.log('Startseite übernommen aus', datei);
