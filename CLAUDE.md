# DoLabst – Arbeitsweise für Claude Code

Ich bin Theo Dost und biete unter DoLabst (dolabst.de, aus Münster) Websites, Redesigns und Smartphone-Apps für Creator und kleine Unternehmen an. Antworte auf Deutsch, kurz und verständlich.

## Ordnerstruktur (Vorschlag)
- `dolabst.de/` – Klon von github.com/tddev-hub/tddev-hub.github.io (meine eigene Website)
- `vorlage/` – meine Astro-Website-Vorlage für Kunden (Astro, Pages CMS, Cloudflare Pages; farblich neutral mit Design-Tokens)
- `kunden/<kunde>/` – pro Kunde: `NOTIZEN.md` (Stand, Entscheidungen, offene Punkte), Recherche, Entwürfe, Fragebogen, `DESIGN.md`, `INHALTE.md`
- `fragebogen-vorlage.html` – Vorlage für Kunden-Fragebogen

Nach jeder Sitzung `kunden/<kunde>/NOTIZEN.md` aktualisieren, damit der Stand nicht verloren geht.

## Ablauf pro Kunde
1. **Recherche:** Instagram, bestehende Website oder Shop auswerten. Ergebnisse in NOTIZEN.md.
2. **Entwürfe:** 2–3 Stilentwürfe als einzelne HTML-Dateien (kein Braun-Beige), damit der Kunde sieht, was möglich ist.
3. **Fragebogen:** Auf Basis von fragebogen-vorlage.html, vorausgefüllt mit Recherche und den Angaben aus dem Kontaktformular (Block „Vorlage für den Fragebogen (Schritt 2)“: Projektart Neue Website / Redesign / Smartphone-App, Branche, Wünsche). Kurz und minimalistisch, max. 7 Fragen, verständlich ohne IT-Wissen. Verlinkt die Entwürfe (target="_blank" rel="noopener"). Nur System-Schriften.
4. **Briefing auswerten:** Antworten des Kunden → `DESIGN.md`-Vorschlag und `INHALTE.md` (Inhaltsliste), offene Punkte auflisten.
5. **Umsetzung:** Kopie der Vorlage, auf eigenem Branch, lokale Vorschau mit `npm run dev`.

## Kundenbereich auf dolabst.de
- Jeder Kunde bekommt einen Link: `dolabst.de/kunde/<code>/` (Entwürfe + Fragebogen unter `…/fragebogen/`). Code = Name der Firma oder Person + 6 Zufallszeichen, erzeugen mit `node werkzeuge/kundencode.mjs "Name"`. Seiten sind nicht verlinkt, noindex/nofollow.
- Alte Kunden bleiben unter `dolabst.de/briefing/<code>/` (`ort: 'briefing'` in `src/lib/daten.ts`).
- Neuer Kunde = Ordner anlegen, Eintrag ergänzen, bauen, Branch + PR, Merge erst nach meinem Okay.
- Bestehend: Testkunde `atelier-mira-hc9hvc` (Beispieldaten, alte Adresse /briefing/test-atelier-mira/ leitet weiter). Doris (Laufen lernen wie barfuß) ist nur Testkundin, nicht als Referenz zeigen; ihre Seiten wurden am 16.12.2026 entfernt.
- **Kundensachen (echte Namen, Firmen, Entwürfe, Fragebögen) nie in dieses öffentliche Repo.** Nur erfundene Beispiele wie Atelier Mira. Kundenvorschauen privat hinter Cloudflare Access.

## Regeln für Inhalte und Rechtliches
- Keine erfundenen Inhalte, Testimonials oder Rechtstexte. Beispieldaten immer sichtbar als Beispiel kennzeichnen.
- Texte, Bilder, Logos, Impressum und Datenschutz liefert der Kunde. Er bestätigt schriftlich, dass er die Rechte hat und für die Inhalte verantwortlich ist. Ich bin nicht für Inhalte verantwortlich.
- Rechtstexte erstellt der Kunde (Generator oder Anwalt). Fehlende als offenen Punkt melden, nicht selbst schreiben. Keine Rechtsberatung.
- Ohne Impressum, Datenschutz und schriftliche Freigabe des Kunden (per Mail) kein Livegang.
- Werden Formulardaten des Kunden verarbeitet: auf AVV hinweisen. Domain und Hosting-Konto möglichst auf den Kunden.
- Keine Stile bekannter Marken kopieren.

## Technik
- DSGVO: keine externen Fonts, Tracker oder Cookies ohne Einwilligung. System-Schriften oder lokal eingebunden.
- Barrierefreiheit, alle Bilder mit Alt-Text.
- Übergabe mit kurzer CMS-Anleitung und Liste der Zugänge.
- Immer auf eigenem Branch arbeiten. Merge nur auf meine Ansage.
- Kontakt für Kunden: kontakt@dolabst.de

## dolabst.de (eigene Website) – WICHTIG
- Astro, deployt per GitHub Actions auf GitHub Pages. Jeder Push auf main geht sofort live.
- Domain und Mail bei Strato, Postfächer über iCloud. Bleibt so, kein Nameserver-Umzug.
- **Diese Adressen dürfen sich nie ändern** (Apps FullOut und RIVET sind im App Store): `/fullout/`, `/fullout/privacy/`, `/rivet/`, `/privacy/`, `/impressum/`, `/wakedeal/*`, `/briefing/*`, App-Symbole. RIVET nutzt tddev-hub.github.io/privacy/.
- Vor jedem Merge `npm run build` – prüft automatisch, dass alle alten App-Dateien erreichbar und unverändert sind.
- `werkzeuge/startseite-uebernehmen.mjs` überschreibt `src/inhalte/startseite.html` mit allen späteren Ergänzungen – nicht ausführen.
- Texte: „wir“, „Aus Münster“ ok, keine Preise, Apps neutral („Apps für iPhone und iPad, eigene und auf Anfrage“), kein Spiele-Bezug. Wort „Briefing“ nicht verwenden, stattdessen „Kundenbereich“ (URL /briefing/ bleibt).
- Logo-Dateien: logo/final (hell/dunkel, Zeichen = Favicon). Farben: Blau #1f35d6, Koralle #ff8f73.
- Kontaktformular: öffnet aktuell eine Mail. Echtes Formular vorbereitet (Cloudflare Worker + Turnstile + Resend, Code in `worker/`, Anleitung `worker/ANLEITUNG.md`). Aktiv erst, wenn `FORMULAR.ziel` und `turnstile` in `src/skripte/startseite.js` eingetragen sind und die Datenschutzerklärung Cloudflare und Resend nennt.
- Referenzen in `src/inhalte/referenzen.ts`, dolabst.de steht am Ende.

## Offene Punkte (Stand 15.12.2026)
- Konten Cloudflare + Resend anlegen, Datenschutz ergänzen, dann Formular aktivieren.
- Später: Anfragen-Übersicht (Cloudflare D1 oder Supabase EU) mit Status neu / in Arbeit / Angebot / abgeschlossen.
- fragebogen-vorlage.html überarbeiten (Google Fonts raus, Links im neuen Tab, Formular-Block übernehmen, Antworten erst per Mail, später über den Worker).
- Website-Vorlage in ein privates GitHub-Repository pushen.
- Kurze AGB / Angebotsvorlage mit den Inhalts-Regeln von einem Anwalt prüfen lassen.
