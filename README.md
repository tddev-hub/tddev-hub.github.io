# dolabst.de

Website von DoLabst, gebaut mit [Astro](https://astro.build), veröffentlicht über GitHub Pages (Domain per `public/CNAME`).

## Wichtig: geschützte Adressen
FullOut und RIVET sind live im App Store und verweisen auf Seiten dieser Website
(z. B. `dolabst.de/fullout/privacy/`, `tddev-hub.github.io/privacy/` → `dolabst.de/privacy/`).
Adressen und Texte von `/fullout/*`, `/rivet/*`, `/wakedeal/*`, `/privacy/`, `/impressum/` und `/briefing/*`
dürfen sich nicht ändern. `npm run build` prüft das automatisch (`werkzeuge/pruefen.mjs`) gegen die alte Website
und bricht bei jeder Abweichung ab – auch bei der Veröffentlichung über GitHub Actions.

## Aufbau
| Was | Wo |
|---|---|
| Farben, Schrift, Radien (Design-Tokens) | `src/styles/tokens.css` |
| Rahmen der Unterseiten (Kopf, Fuß) | `src/layouts/Rahmen.astro`, `src/styles/seiten.css` |
| Startseite | `src/inhalte/startseite.html`, `src/styles/start.css` |
| Rechtstexte (Markdown) | `src/inhalte/*.md` |
| Datenschutzerklärung der Website | `src/inhalte/datenschutz.html` → `/datenschutz/` |
| Apps und Kundenbereiche | `src/lib/daten.ts` (Anleitung als Kommentar) |
| Fragebogen im Kundenbereich (eine Vorlage für alle) | `src/lib/fragebogen.ts`, `src/skripte/fragebogen.js`, `src/styles/fragebogen.css` → `/kunde/<code>/fragebogen/` |
| Kundenbereich je Kunde (Entwürfe + Fragebogen) | `/kunde/<code>/`, Code mit `node werkzeuge/kundencode.mjs "Name"`, Entwürfe in `public/kunde/<code>/` |
| Bilder, Logo, Kundenentwürfe | `public/` |

Startseite aus einem neuen Entwurf übernehmen: `node werkzeuge/startseite-uebernehmen.mjs <entwurf.html>`. Achtung: Das überschreibt die seit Entwurf v10 direkt in `src/inhalte/startseite.html` gemachte Beispiel-Kundenseite im Startbild (Klassen `k-…`); eigene Ergänzungen stehen in `src/styles/start-extra.css`.

## Befehle
```
npm install
npm run dev      # Vorschau auf localhost:4321
npm run build    # baut nach dist/ und prüft alle geschützten Adressen
```

## Veröffentlichen
Jeder Push auf `main` baut und veröffentlicht automatisch (`.github/workflows/veroeffentlichen.yml`).
Einmalig nötig: GitHub → Settings → Pages → Source „GitHub Actions“.
Keine externen Schriften, Skripte oder Tracker; das Formular „Direkt starten“ öffnet nur eine fertige Mail an kontakt@dolabst.de.
