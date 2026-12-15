// ---------- Apps ----------
// NEUE APP HINZUFÜGEN:
//   1. Eintrag ergänzen (id = Ordnername in der Adresse, z. B. 'meineapp').
//   2. Texte anlegen: src/inhalte/<id>-datenschutz.md (Deutsch) und src/inhalte/<id>-privacy.md (Englisch).
//   3. Symbol als public/<id>/symbol.png (oder .svg) ablegen und unter `symbol` eintragen.
//   4. Bauen: npm run build. Daraus entstehen /<id>/datenschutz/ und /<id>/privacy/ und der Eintrag auf /privacy/.
//   Eine eigene App-Startseite (/<id>/) legt man als src/pages/<id>/index.astro an und setzt `startseite: true`.
export type App = { id: string; name: string; mail: string; symbol?: string; startseite?: boolean; kurz: string; status: string };
export const APPS: App[] = [
  { id: 'wakedeal', name: 'WakeDeal', mail: 'wakedeal@dolabst.de', symbol: '/wakedeal/symbol.svg', startseite: true,
    kurz: 'Wecker mit Einsatz.', status: 'Demnächst' },
  { id: 'fullout', name: 'FullOut', mail: 'fullout@dolabst.de', symbol: '/fullout/symbol.png', startseite: true,
    kurz: 'Reaktionszeit auf die Millisekunde.', status: 'Im App Store' },
  { id: 'rivet', name: 'RIVET', mail: 'rivet@dolabst.de', symbol: '/rivet/symbol.png', startseite: true,
    kurz: 'Für Runden mit Freunden.', status: 'Im App Store' },
];
export const app = (id: string) => APPS.find(a => a.id === id)!;

// ---------- Kunden-Briefings unter dolabst.de/briefing/ ----------
// dolabst.de/briefing/ zeigt nur ein Feld „Zugangscode“. Der Code ist gleichzeitig der Ordnername.
// Eine Liste der Codes steht nirgends auf der Website: Die Seite prüft nur, ob der Ordner existiert.
// NEUEN KUNDEN HINZUFÜGEN:
//   1. Code: Vorname + Bindestrich + 6 zufällige Zeichen (a–z, 2–9), z. B. 'anna-q8m4tx'.
//   2. Entwürfe und Fragebogen als HTML in public/briefing/<code>/ ablegen.
//      In jede Datei in den <head>: <meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer">
//      Im Fragebogen die Entwurf-Links relativ setzen (z. B. "entwurf-frisch.html").
//   3. Hier einen Eintrag ergänzen und bauen.
export type Briefing = { code: string; kunde: string; anrede: string; entwuerfe: [string, string, string][]; fragebogen: string };
export const BRIEFINGS: Briefing[] = [
  { code: 'doris-z3v3c5', kunde: 'laufen lernen wie barfuß', anrede: 'Hallo Doris',
    entwuerfe: [
      ['Entwurf A', 'Hell & frisch', 'entwurf-frisch.html'],
      ['Entwurf B', 'Bunt & verspielt', 'entwurf-verspielt.html'],
      ['Entwurf C', 'Klar & handwerklich', 'entwurf-klar.html'],
    ],
    fragebogen: 'fragebogen.html' },
  // Testkunde zum Ausprobieren des Ablaufs (Theo, 15.12.): frei erfunden, überall als Beispiel gekennzeichnet.
  { code: 'test-atelier-mira', kunde: 'Atelier Mira (Testkunde, Beispieldaten)', anrede: 'Hallo Mira',
    entwuerfe: [
      ['Entwurf A', 'Ruhig & hell', 'entwurf-ruhig.html'],
      ['Entwurf B', 'Kräftig & modern', 'entwurf-kraeftig.html'],
    ],
    fragebogen: 'fragebogen.html' },
];
