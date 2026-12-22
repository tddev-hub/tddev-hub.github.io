// Prüft den Bau (dist/) gegen die letzte Fassung der alten Website (Git-Stand 5635226, früher e2cffb3, 15.12.2026; Historie am 16.12.2026 bereinigt).
// So bleibt dauerhaft sichergestellt, dass alle Adressen und Rechtstexte erhalten bleiben.
// Aufruf nach `npm run build`:  node werkzeuge/pruefen.mjs [git-ref]
// Geprüft wird:
//  1. Jede bisherige Datei gibt es weiter unter derselben Adresse (App-Store-Links!).
//  2. Bilder, Kundenentwürfe, CNAME sind Byte für Byte gleich.
//  3. Jede bisherige Seite (außer der Startseite) hat denselben Titel, dieselbe Sprache, dieselben Robots-Angaben,
//     denselben sichtbaren Text im Hauptbereich und dieselben Links dort.
//  4. Alle internen Links im Bau zeigen auf vorhandene Seiten/Dateien.
//  5. Keine externen Schriften, Skripte, Stylesheets oder Bilder (DSGVO).
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ref = process.argv[2] || '5635226';
const ENTFERNT = ['briefing/testkunde-entfernt/'];
const dist = fileURLToPath(new URL('../dist/', import.meta.url)); // auch unter Windows ein gültiger Pfad
const git = (...a) => execFileSync('git', a, { maxBuffer: 1 << 26 });
const alt = git('ls-tree', '-r', '--name-only', ref).toString().trim().split('\n')
  .filter(p => !p.startsWith('_') && !p.startsWith('.') && !p.includes('/_'))
  // Bewusst entfernt (Theo, 16.12.2026): Kundendaten gehören nicht ins öffentliche Repo.
  .filter(p => !ENTFERNT.some(e => p.startsWith(e)));
// Neues WakeDeal-Symbol „Nachtblau“ (Theo, 22.12.2026): Adresse bleibt, Bild darf sich ändern.
const NEUES_BILD = ['wakedeal/symbol.svg'];
// WakeDeal-Datenschutz und -Nutzungsbedingungen an den App-Stand angepasst (22.12.2026): Adresse, Titel und Sprache bleiben geprüft, der Text darf sich ändern.
const NEUER_TEXT = ['wakedeal/datenschutz/index.html', 'wakedeal/privacy/index.html', 'wakedeal/nutzungsbedingungen/index.html'];
let fehler = 0, ok = 0;
// Bewusste, von Theo gewünschte Änderungen (15.12.2026): „Briefing“ heißt jetzt „Kundenbereich“, Adressen bleiben.
const ERLAUBT = {
  // Link auf die englischen Nutzungsbedingungen (22.12.2026)
  'wakedeal/index.html': [['<a href="/wakedeal/nutzungsbedingungen/">Nutzungsbedingungen</a>', '<a href="/wakedeal/nutzungsbedingungen/">Nutzungsbedingungen</a> · <a href="/wakedeal/terms/">Terms of Use (English)</a>']],
  'briefing/index.html': [['Briefing – DoLabst', 'Kundenbereich – DoLabst'], ['<h1>Briefing</h1>', '<h1>Kundenbereich</h1>']],
};
const fehlt = m => { fehler++; console.log('✗ ' + m); };

const haupt = h => (h.match(/<main[^>]*>([\s\S]*)<\/main>/) || [, h])[1];
const text = h => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
const links = h => [...h.matchAll(/\b(?:href|src)="([^"]*)"/g)].map(m => m[1].replace(/&amp;/g, '&'));
const kopf = h => ({
  titel: (h.match(/<title>([\s\S]*?)<\/title>/) || [])[1]?.replace(/&amp;/g, '&'),
  sprache: (h.match(/<html lang="([^"]+)"/) || [])[1],
  robots: [...h.matchAll(/<meta name="(robots|referrer)" content="([^"]+)"/g)].map(m => m[1] + '=' + m[2]).sort().join(' '),
  beschreibung: (h.match(/<meta name="description" content="([^"]*)"/) || [])[1]?.replace(/&amp;/g, '&'),
});

for (const pfad of alt) {
  const neu = join(dist, pfad);
  if (!existsSync(neu)) { fehlt(`fehlt: /${pfad}`); continue; }
  if (NEUES_BILD.includes(pfad)) { ok++; continue; }
  const vorher = git('show', `${ref}:${pfad}`);
  const nachher = readFileSync(neu);
  if (!pfad.endsWith('index.html')) {
    // Unter Windows (git core.autocrlf) kommen Textdateien mit CRLF aus dem Checkout: nur das gilt nicht als Änderung.
    // Erlaubte Wortänderungen (ERLAUBT) werden vorher eingerechnet, alles andere muss gleich bleiben.
    const lf = b => b.toString('latin1').replace(/\r\n/g, '\n');
    let v = lf(vorher);
    for (const [a, b] of ERLAUBT[pfad] || []) {
      const [al, bl] = [a, b].map(s => Buffer.from(s, 'utf8').toString('latin1')); // gleiche Kodierung wie die Datei
      if (!v.includes(al)) fehlt(`/${pfad}: erwartete Stelle fehlt: ${a}`); v = v.split(al).join(bl);
    }
    if (Buffer.compare(vorher, nachher) && v !== lf(nachher)) fehlt(`Datei verändert: /${pfad}`); else ok++;
    continue;
  }
  if (pfad === 'index.html') { ok++; continue; } // Startseite wird bewusst neu gestaltet
  let v = vorher.toString(); const n = nachher.toString();
  for (const [a, b] of ERLAUBT[pfad] || []) { if (!v.includes(a)) fehlt(`/${pfad}: erwartete Stelle fehlt: ${a}`); v = v.split(a).join(b); }
  const kv = kopf(v), kn = kopf(n);
  for (const k of Object.keys(kv)) if (kv[k] !== kn[k]) fehlt(`/${pfad}: ${k} anders: "${kv[k]}" → "${kn[k]}"`);
  if (NEUER_TEXT.includes(pfad)) { ok++; continue; }
  const tv = text(haupt(v)), tn = text(haupt(n));
  if (tv !== tn) {
    let i = 0; while (tv[i] === tn[i]) i++;
    fehlt(`/${pfad}: Text weicht ab bei …${tv.slice(Math.max(0, i - 40), i + 40)}… → …${tn.slice(Math.max(0, i - 40), i + 40)}…`);
  }
  const lv = links(haupt(v)).join('\n'), ln = links(haupt(n)).join('\n');
  if (lv !== ln) fehlt(`/${pfad}: Links im Inhalt anders`);
  // Kopf- und Fußlinks von früher müssen weiter vorhanden sein
  for (const l of new Set(links(v.replace(haupt(v), '')))) if (!l.startsWith('data:') && !links(n).includes(l)) fehlt(`/${pfad}: Link aus Kopf/Fuß fehlt: ${l}`);
  if (tv === tn && lv === ln) ok++;
}

// Alle internen Links und externe Einbindungen im neuen Bau
const alle = [];
(function lauf(d) { for (const e of readdirSync(d)) { const p = join(d, e); statSync(p).isDirectory() ? lauf(p) : alle.push(p); } })(dist);
for (const datei of alle.filter(p => p.endsWith('.html'))) {
  const h = readFileSync(datei, 'utf8'), rel = datei.slice(dist.length);
  for (const m of h.matchAll(/<(?:script|img|link|iframe|source|video|audio)\b[^>]*\b(?:src|href)="(https?:)?\/\/[^"]*"/g)) fehlt(`/${rel}: externe Einbindung ${m[0]}`);
  if (/@import|fonts\.googleapis|fonts\.gstatic|url\(\s*['"]?https?:/.test(h)) fehlt(`/${rel}: externe Schrift/Stylesheet`);
  if (/^(briefing|kunde)[\\/]/.test(rel) && rel.split(/[\\/]/).length > 2 && !rel.endsWith('index.html')) continue; // Kundenentwürfe unverändert
  for (const l of links(h)) {
    if (!l.startsWith('/') || l.startsWith('//')) continue;
    const p = l.split('#')[0].split('?')[0];
    const ziel = join(dist, p.endsWith('/') ? p + 'index.html' : p);
    if (!existsSync(ziel)) fehlt(`/${rel}: toter Link ${l}`);
  }
}
const cname = readFileSync(join(dist, 'CNAME'), 'utf8').trim();
if (cname !== 'dolabst.de') fehlt('CNAME ist nicht dolabst.de');

console.log(`\n${ok} von ${alt.length} bisherigen Dateien geprüft und unverändert erreichbar, ${fehler} Fehler.`);
process.exit(fehler ? 1 : 0);
