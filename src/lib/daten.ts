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

// ---------- Kundenbereiche unter dolabst.de/kunde/<code>/ ----------
// Jeder Kunde bekommt genau einen Link: dolabst.de/kunde/<code>/ (Entwürfe + Fragebogen unter …/fragebogen/).
// dolabst.de/kunde/ zeigt nur ein Feld „Zugangscode“. Der Code ist gleichzeitig der Ordnername.
// Eine Liste der Codes steht nirgends auf der Website: Die Seite prüft nur, ob der Ordner existiert.
// Alte Kunden liegen weiter unter /briefing/<code>/ (ort: 'briefing'), diese Adressen bleiben für immer.
// NEUEN KUNDEN HINZUFÜGEN:
//   1. Code erzeugen: node werkzeuge/kundencode.mjs "Name der Firma oder Person"
//      → Name + Bindestrich + 6 zufällige Zeichen, z. B. 'atelier-mira-hc9hvc'.
//   2. Nur die Entwürfe als HTML in public/kunde/<code>/ ablegen.
//      In jede Datei in den <head>: <meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer">
//      Keine externen Schriften (Google Fonts o. Ä.): `npm run build` bricht sonst ab.
//   3. Hier einen Eintrag ergänzen (Muster: atelier-mira-hc9hvc) und bauen. Der Fragebogen entsteht daraus
//      automatisch unter dolabst.de/kunde/<code>/fragebogen/ (Aufbau: src/lib/fragebogen.ts).
//      Unter `fragebogen.vorlage` den Block „Vorlage für den Fragebogen (Schritt 2)“ aus der Anfrage-Mail
//      unverändert einfügen. Unter `recherche` steht, was du selbst gefunden hast (Instagram, alte Website).
//      Nichts erfinden: Was du nicht weißt, leer lassen. Der Kunde ergänzt es im Fragebogen.
//      Optional pro Entwurf als 4. Wert: Kurzbeschreibung und Farben für die Vorschau im Fragebogen.

// Stilvorschau im Fragebogen: Beschreibung und Farben [Hintergrund, Schrift, Akzent]
export type EntwurfVorschau = { text: string; farben: [string, string, string] };
export type Entwurf = [nr: string, name: string, datei: string, vorschau?: EntwurfVorschau];

// Block „Vorlage für den Fragebogen (Schritt 2)“ aus der Anfrage-Mail (Kontaktformular bzw. Worker)
export type Vorlage = {
  vorname: string;
  auftrag: string;              // 'Neue Website', 'Redesign', 'Smartphone-App' (auch mehrere, mit Komma)
  branche: string;
  gefunden: string;             // „Was ich mache“ in den Worten des Kunden
  ziele: string[];              // „Wichtig ist mir …“, im Fragebogen vorausgewählt
  links: [string, string][];
  domain: string;
};
export type Fragebogen = {
  vorlage: Vorlage;
  recherche?: string;           // eigene Recherche, Absätze mit \n trennen
  bereiche: [string, boolean][]; // vorgeschlagene Seitenbereiche bzw. App-Funktionen, true = vorausgewählt
  weitereZiele?: string[];      // zusätzliche Ziele zur Auswahl (nicht vorausgewählt)
  beispiel?: boolean;           // Testkunde: alles wird deutlich als Beispiel gekennzeichnet
};
// fragebogen: Daten für die Vorlage (neu) oder Dateiname eines alten, fertigen Fragebogens (nur testkunde-entfernt)
// ort: 'briefing' nur für alte Kunden unter /briefing/<code>/, sonst /kunde/<code>/
export type Briefing = { code: string; kunde: string; anrede: string; entwuerfe: Entwurf[]; fragebogen: string | Fragebogen; ort?: 'briefing' };
// Adresse des Kundenbereichs, z. B. '/kunde/atelier-mira-hc9hvc/'
export const kundenPfad = (b: Briefing) => `/${b.ort ?? 'kunde'}/${b.code}/`;
export const BRIEFINGS: Briefing[] = [
  { code: 'testkunde-entfernt', ort: 'briefing', kunde: 'Testkundin', anrede: 'Hallo Testkundin',
    entwuerfe: [
      ['Entwurf A', 'Hell & frisch', 'entwurf-frisch.html'],
      ['Entwurf B', 'Bunt & verspielt', 'entwurf-verspielt.html'],
      ['Entwurf C', 'Klar & handwerklich', 'entwurf-klar.html'],
    ],
    fragebogen: 'fragebogen.html' },
  // Testkunde zum Ausprobieren des Ablaufs (Theo, 15.12.): frei erfunden, überall als Beispiel gekennzeichnet.
  // Früher /briefing/test-atelier-mira/, dort liegen jetzt nur Weiterleitungen (public/briefing/test-atelier-mira/).
  { code: 'atelier-mira-hc9hvc', kunde: 'Atelier Mira (Testkunde, Beispieldaten)', anrede: 'Hallo Mira',
    entwuerfe: [
      ['Entwurf A', 'Ruhig & hell', 'entwurf-ruhig.html',
        { text: 'Helles Sandweiß, Terrakotta als Akzent', farben: ['#c2603f', '#ffffff', '#2d1d17'] }],
      ['Entwurf B', 'Kräftig & modern', 'entwurf-kraeftig.html',
        { text: 'Tiefes Blau, große Schrift, klare Kanten', farben: ['#1d2b5e', '#ffffff', '#f2b134'] }],
    ],
    fragebogen: {
      beispiel: true,
      // So kommt der Block aus der Anfrage-Mail (hier mit Beispieldaten):
      vorlage: {
        vorname:"Mira",
        auftrag:"Neue Website",
        branche:"Kunst, Design & Foto",
        gefunden:"Keramikwerkstatt mit Drehkursen und Unikaten (Beispiel)",
        ziele:["Kurse und Termine","online buchen","Inhalte selbst ändern"],
        links:[["Instagram","https://example.com/atelier-mira"]],
        domain:"",
      },
      recherche: 'Atelier Mira ist eine ausgedachte Keramikwerkstatt: Drehkurse für Einsteiger, handgemachte Unikate und eine offene Werkstatt an zwei Abenden pro Woche.\nBisher gibt es nur ein Instagram-Profil, Kurse werden per Nachricht gebucht.',
      bereiche: [['Kurse & Termine', true], ['Unikate', true], ['Offene Werkstatt', true], ['Über mich', true], ['Kontakt / Anfrage', true],
        ['Häufige Fragen', false], ['Gutscheine', false], ['Online-Shop', false]],
      weitereZiele: ['Unikate schöner zeigen'],
    } },
];
