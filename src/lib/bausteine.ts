// HTML-Bausteine der bestehenden App-Seiten. Markup und Text sind bewusst unverändert
// aus der bisherigen Website übernommen; das neue Aussehen kommt nur über CSS.
import { APPS, app, type App } from './daten';
import { esc } from './markdown';

export function symbolBild(a: App, groesse: number, extraKlasse = '') {
  if (!a.symbol) return `<span class="logo">${esc(a.name[0])}</span>`;
  const klasse = [a.symbol.endsWith('.svg') ? '' : 'app-symbol', extraKlasse].filter(Boolean).join(' ');
  return `<img${klasse ? ` class="${klasse}"` : ''} src="${a.symbol}" alt="" width="${groesse}" height="${groesse}">`;
}

export function kontaktBereich(id: string) {
  const a = app(id);
  return `<section class="kontakt box">
  <h2>Kontakt &amp; Support · Contact &amp; Support</h2>
  <p>Fragen, Probleme oder Ideen? Schreib uns.<br>Questions, issues or ideas? Get in touch.</p>
  <p><a class="knopf" href="mailto:${a.mail}?subject=${encodeURIComponent(a.name)}">${a.mail}</a></p>
</section>`;
}

export const rechtsLinks = (a: App) => `<a href="/${a.id}/privacy/">Privacy Policy</a> · <a href="/${a.id}/datenschutz/">Datenschutzerklärung</a>`;
export { APPS };
