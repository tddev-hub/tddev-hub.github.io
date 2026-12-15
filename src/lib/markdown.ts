// Kleiner Markdown-Umsetzer für die Rechtstexte in src/inhalte/*.md.
// Er ist bewusst 1:1 aus dem bisherigen Bauskript übernommen, damit die Texte auf
// dolabst.de Zeichen für Zeichen gleich bleiben (App-Store-Links zeigen auf diese Seiten).
export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function zeile(s: string) {
  s = esc(s);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2">$2</a>');
  s = s.replace(/(^|[\s(:])([\w.+-]+@dolabst\.de)/g, '$1<a href="mailto:$2">$2</a>');
  return s;
}

export function markdown(text: string) {
  text = text.replace(/<!--[\s\S]*?-->/g, '');
  const zeilen = text.split(/\r?\n/);
  let html = '', i = 0;
  while (i < zeilen.length) {
    const z = zeilen[i];
    if (!z.trim()) { i++; continue; }
    let m;
    if ((m = z.match(/^(#{1,3}) (.*)$/))) { html += `<h${m[1].length}>${zeile(m[2])}</h${m[1].length}>\n`; i++; continue; }
    if (/^---+$/.test(z.trim())) { html += '<hr>\n'; i++; continue; }
    if (/^\s*- /.test(z)) {
      html += '<ul>\n';
      while (i < zeilen.length && /^\s*- /.test(zeilen[i])) { html += `<li>${zeile(zeilen[i].replace(/^\s*- /, ''))}</li>\n`; i++; }
      html += '</ul>\n'; continue;
    }
    if (z.trim().startsWith('|')) {
      const reihen: string[] = [];
      while (i < zeilen.length && zeilen[i].trim().startsWith('|')) { reihen.push(zeilen[i].trim()); i++; }
      const zellen = (r: string) => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      html += '<div class="tabelle"><table>\n<thead><tr>' + zellen(reihen[0]).map(c => `<th>${zeile(c)}</th>`).join('') + '</tr></thead>\n<tbody>\n';
      for (const r of reihen.slice(2)) html += '<tr>' + zellen(r).map(c => `<td>${zeile(c)}</td>`).join('') + '</tr>\n';
      html += '</tbody></table></div>\n'; continue;
    }
    const absatz: string[] = [];
    while (i < zeilen.length && zeilen[i].trim() && !/^(#{1,3} |\s*- |\||---+$)/.test(zeilen[i].trim())) { absatz.push(zeile(zeilen[i].trim())); i++; }
    html += `<p>${absatz.join('<br>\n')}</p>\n`;
  }
  return html;
}

// Rechtstexte liegen als Markdown in src/inhalte/ (dort auch über Pages CMS bearbeitbar).
const dateien = import.meta.glob('../inhalte/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
export function inhalt(name: string) {
  const text = dateien[`../inhalte/${name}`];
  if (text === undefined) throw new Error(`Text fehlt: src/inhalte/${name}`);
  return markdown(text);
}
