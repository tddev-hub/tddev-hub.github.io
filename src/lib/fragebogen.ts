// Fragebogen (Schritt 3 im Ablauf): eine Vorlage für alle Kunden, gefüllt aus src/lib/daten.ts.
// Seite: src/pages/kunde/[code]/fragebogen/index.astro → dolabst.de/kunde/<code>/fragebogen/ (alte Kunden: /briefing/…)
// Ablauf im Browser: src/skripte/fragebogen.js, Aussehen: src/styles/fragebogen.css
import { kundenPfad, type Briefing, type Fragebogen } from './daten';

// Versand der Antworten.
// Solange `ziel` leer ist, öffnet „Absenden“ eine fertige Mail an kontakt@dolabst.de (wie das Kontaktformular).
// Sobald der Cloudflare Worker läuft (worker/ANLEITUNG.md), hier dieselben Werte wie in src/skripte/startseite.js
// eintragen. Dann wird direkt gesendet, die Mail bleibt als Ausweg, falls das Senden scheitert.
export const VERSAND = {
  ziel: '',        // Adresse des Workers, z. B. 'https://anfrage.dolabst.de'
  turnstile: '',   // Turnstile „Site Key“ (öffentlich)
};

export const KONTAKT = { mail: 'kontakt@dolabst.de', betreuer: 'Theo Dost (DoLabst)' };

export const hatVorlage = (b: Briefing): b is Briefing & { fragebogen: Fragebogen } => typeof b.fragebogen === 'object';

// Adresse des Fragebogens für die Kundenseite (alte Kunden: fertige Datei im Ordner)
export const fragebogenLink = (b: Briefing) => (hatVorlage(b) ? 'fragebogen/' : b.fragebogen);

// Alles, was der Fragebogen im Browser braucht. Wird als JSON in die Seite geschrieben.
export function fragebogenDaten(b: Briefing & { fragebogen: Fragebogen }) {
  const f = b.fragebogen, v = f.vorlage;
  const auftrag = v.auftrag.split(',').map(s => s.trim()).filter(Boolean);
  const nurApp = auftrag.length > 0 && auftrag.every(a => a === 'Smartphone-App');
  return {
    code: b.code,
    pfad: kundenPfad(b),
    kunde: b.kunde,
    vorname: v.vorname || b.anrede.replace(/^Hallo\s+/, ''),
    auftrag,
    nurApp,
    redesign: auftrag.includes('Redesign'),
    branche: v.branche,
    selbst: v.gefunden,
    recherche: f.recherche || '',
    ziele: v.ziele,
    weitereZiele: f.weitereZiele || [],
    bereiche: f.bereiche,
    links: v.links,
    domain: v.domain,
    beispiel: !!f.beispiel,
    stile: b.entwuerfe.map(([nr, name, datei, vorschau], i) => ({
      id: String.fromCharCode(97 + i), nr, name, link: kundenPfad(b) + datei,
      text: vorschau?.text || '', farben: vorschau?.farben || null,
    })),
    kontakt: KONTAKT,
    versand: VERSAND,
  };
}

// JSON sicher in ein <script type="application/json"> schreiben
export const alsJson = (d: unknown) => JSON.stringify(d).replace(/</g, '\\u003c');
