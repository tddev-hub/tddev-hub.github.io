// Referenzen auf der Startseite (#referenzen).
// Neues Projekt ergänzen: Eintrag oben einfügen, Vorschaubild nach public/referenzen/<name>.webp
// (16:10, ca. 1200×750, ohne Personen ohne deren Einverständnis). Nur echte Projekte mit Zustimmung der Kunden.
export interface Referenz {
  name: string;            // z. B. "Atelier Beispiel"
  art: string[];           // Schlagworte, z. B. ["Website", "Als App installierbar"]
  text: string;            // ein, zwei Sätze
  url?: string;            // Link zur Live-Seite
  linkText?: string;
  bild?: string;           // Vorschaubild, z. B. "/referenzen/kunde.webp"
  logoHell?: string;       // alternativ: Logo auf Farbfläche (hell/dunkel)
  logoDunkel?: string;
  farbe?: string;          // Akzentfarbe der Kachel
  seit?: string;           // z. B. "Dezember 2026"
  eigene?: boolean;        // eigene Projekte (dolabst.de) stehen immer am Ende
}

export const REFERENZEN: Referenz[] = [
  {
    name: 'dolabst.de',
    art: ['Website', 'Als App installierbar', 'Ohne Tracker'],
    text: 'Unser eigener Auftritt, gebaut mit derselben Vorlage wie jede Kundenseite.',
    url: '#pwa', linkText: 'Als App testen',
    logoHell: '/logo/dolabst-logo-hell.svg', logoDunkel: '/logo/dolabst-logo-dunkel.svg',
    farbe: '#1f35d6', seit: 'Dezember 2026', eigene: true,
  },
];

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

const karte = (r: Referenz) => {
  const extern = r.url && /^https?:/.test(r.url);
  const bild = r.bild
    ? `<img src="${esc(r.bild)}" alt="" loading="lazy" width="1200" height="750">`
    : `<img class="l-h" src="${esc(r.logoHell || '')}" alt="" width="130" height="64"><img class="l-d" src="${esc(r.logoDunkel || r.logoHell || '')}" alt="" width="130" height="64">`;
  return `  <article class="ref rv" style="--ref:${esc(r.farbe || '#1f35d6')}">
    <div class="ref-bild${r.bild ? '' : ' logo-flaeche'}"><div class="ref-bar"><i></i><i></i><i></i><span>${esc(r.name)}</span></div><div class="ref-inhalt">${bild}</div></div>
    <div class="ref-text"><h3>${esc(r.name)}</h3><ul class="ref-tags">${r.art.map(a => `<li>${esc(a)}</li>`).join('')}</ul><p>${esc(r.text)}</p>
    ${r.url ? `<a class="ref-link" href="${esc(r.url)}"${extern ? ' target="_blank" rel="noopener"' : ''}>${esc(r.linkText || 'Ansehen')} ${extern ? '↗' : '→'}</a>` : ''}${r.seit ? `<span class="ref-seit">Online seit ${esc(r.seit)}</span>` : ''}</div>
  </article>`;
};

// Reihenfolge: Kundenprojekte, dann „Dein Projekt“, dann eigene Projekte (dolabst.de) am Ende
export const referenzenHtml = () => `<div class="refs">
${REFERENZEN.filter(r => !r.eigene).map(karte).join('\n')}
  <a class="ref ref-frei rv" href="#start" data-art="Neue Website"><span class="ref-plus" aria-hidden="true">+</span><h3>Dein Projekt</h3><p>Hier ist Platz für deine Website. Erzähl uns davon, der Start ist kostenfrei.</p><span class="ref-link">Anfrage starten →</span></a>
${REFERENZEN.filter(r => r.eigene).map(karte).join('\n')}
</div>`;
