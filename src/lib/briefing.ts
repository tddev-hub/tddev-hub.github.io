// Kundenbereich: Zugangsseite und Startseite je Kunde.
// Neu: /kunde/ und /kunde/<code>/. Alte Adressen /briefing/ und /briefing/<code>/ bleiben, damit verschickte Links weiter funktionieren.
import type { Briefing } from './daten';
import { esc } from './markdown';
import { fragebogenLink } from './fragebogen';

export const BRIEFING_CSS = `<style>
.feld{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:20px 0 8px}
.feld input{font:inherit;padding:10px 16px;border-radius:999px;border:1px solid var(--rand);background:var(--flaeche);color:var(--text);min-width:0;flex:1 1 220px;max-width:320px}
.feld input:focus{outline:2px solid var(--akzent);outline-offset:1px}
.feld button{font:inherit;border:0;cursor:pointer;margin:0}
.hinweis{min-height:1.6em;color:var(--akzent);margin:4px 0 0}
.karte .pfeil{margin-left:auto;color:var(--leise);flex:none}
</style>`;

export const zugang = `${BRIEFING_CSS}
<section class="held">
  <h1>Kundenbereich</h1>
  <p class="unter">Deine Entwürfe und dein Fragebogen.</p>
  <form class="feld" id="form" autocomplete="off">
    <label for="code" class="klein" style="flex-basis:100%;margin:0">Zugangscode</label>
    <input id="code" name="code" type="text" inputmode="text" autocapitalize="none" spellcheck="false" placeholder="z. B. name-a1b2c3" required>
    <button class="knopf" type="submit">Öffnen</button>
  </form>
  <p class="hinweis" id="hinweis" role="status"></p>
  <p class="klein">Keinen Code bekommen? Schreib an <a href="mailto:kontakt@dolabst.de">kontakt@dolabst.de</a>.</p>
</section>
<script>
const form = document.getElementById('form'), feld = document.getElementById('code'), hinweis = document.getElementById('hinweis');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const code = feld.value.trim().toLowerCase().replace(/\\s+/g, '');
  if (!/^[a-z0-9][a-z0-9-]{2,60}$/.test(code)) { hinweis.textContent = 'Bitte gib deinen Zugangscode ein.'; return; }
  hinweis.textContent = 'Einen Moment …';
  for (const ort of ['/kunde/', '/briefing/']) {
    const ziel = ort + code + '/';
    try {
      const antwort = await fetch(ziel, { method: 'HEAD', cache: 'no-store' });
      if (antwort.ok) { location.href = ziel; return; }
    } catch (err) {}
  }
  hinweis.textContent = 'Diesen Code kennen wir nicht. Bitte prüf die Schreibweise.';
});
</script>`;

export const kundenseite = (b: Briefing) => `${BRIEFING_CSS}
<section class="held">
  <h1>${esc(b.anrede)}!</h1>
  <p class="unter">Kundenbereich für ${esc(b.kunde)}</p>
  <p class="klein">Schau dir die Entwürfe in Ruhe an und füll danach den Fragebogen aus.</p>
</section>
<section class="schritte">
  <h2 style="margin:0">1. Entwürfe ansehen</h2>
${b.entwuerfe.map(([nr, name, datei]) => `  <a class="karte" href="${datei}" target="_blank" rel="noopener">
    <div><h2>${esc(nr)}</h2><p>${esc(name)}</p></div><span class="pfeil">öffnet in neuem Tab ↗</span>
  </a>`).join('\n')}
  <h2 style="margin:16px 0 0">2. Fragebogen ausfüllen</h2>
  <a class="karte hervor" href="${fragebogenLink(b)}">
    <span class="nr">?</span><div><h2>Fragebogen</h2><p>Höchstens 7 kurze Fragen, vieles ist schon vorausgefüllt.</p></div>
  </a>
</section>
<section class="kontakt"><h2>Fragen?</h2><p><a href="mailto:kontakt@dolabst.de">kontakt@dolabst.de</a></p></section>`;
