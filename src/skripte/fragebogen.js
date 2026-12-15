// Fragebogen im Browser. Daten kommen aus <script id="fb-daten"> (src/lib/fragebogen.ts → fragebogenDaten).
// Höchstens 7 Fragen, vorausgefüllt aus Anfrage und Recherche. Antworten bleiben bis zum Absenden nur in diesem Browser.
{
const D = JSON.parse(document.getElementById('fb-daten').textContent);
const KEY = 'fragebogen-' + D.code, VERSION = 1;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const farbe = c => /^#[0-9a-f]{3,8}$/i.test(c || '') ? c : '';
const B = D.beispiel ? ' <span class="beispiel">Beispiel</span>' : '';
const WAS = D.nurApp ? 'App' : 'Website';
const einzig = a => [...new Set(a.filter(Boolean))];
const ZIELE = einzig([...D.ziele, ...D.weitereZiele, 'Inhalte selbst ändern']);

const START = {
  v: VERSION, step: 0, passt: '', korrektur: '', eigen: '',
  ziel: [...D.ziele], zielExtra: '',
  bereiche: D.bereiche.filter(b => b[1]).map(b => b[0]), bereichExtra: '', alteSeite: '', werkzeug: '',
  stil: '', vorbild: '', stilNotiz: '', farbenEigen: '',
  links: D.links.map(l => [...l]),
  fotos: '', fotoLink: '', rechte: false, logo: '', texte: '',
  domain: D.domain ? 'Ja' : '', domainName: D.domain || '', appName: '', ansprache: '',
  termin: '', sonst: '', gesendet: '',
};
let S = { ...START };
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.v === VERSION) S = Object.assign(S, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const $ = id => document.getElementById(id);
const app = $('app'), next = $('next'), back = $('back'), bar = $('bar'), count = $('count');
const chips = (name, opts, multi, sel) => `<div class="chips">${opts.map(o => `<label class="chip${multi ? ' box' : ''}"><input type="${multi ? 'checkbox' : 'radio'}" name="${name}" value="${esc(o)}" ${(multi ? sel.includes(o) : sel === o) ? 'checked' : ''}>${esc(o)}</label>`).join('')}</div>`;
const optional = ' <span class="muted">(optional)</span>';
const hatText = !!(D.selbst || D.recherche);

const FOTO_LINK = 'Ich schicke einen Link zu meinen Fotos', FOTO_INSTA = 'Nehmt Fotos von meinem Instagram', FOTO_OFFEN = 'Bitte zusammen überlegen';
const PASST = 'Passt genau';
// Buchung, Termine, Shop oder Gutscheine gewählt? Dann fragen, ob schon ein Programm dafür genutzt wird.
const braucht = () => [...S.ziel, ...S.bereiche].some(x => /buch|termin|shop|gutschein|bestell/i.test(x));

const steps = [
  { btn: "Los geht's", render: () => `<h1>Hallo ${esc(D.vorname)}!</h1>
    <p>Damit deine ${WAS} genau zu dir passt, brauche ich ein paar kurze Antworten von dir.</p>
    <div class="card"><p><b>7 kurze Fragen · etwa 5 Minuten</b></p>
    <p class="muted small" style="margin:0">Vieles habe ich schon vorausgefüllt. Du musst nur bestätigen oder korrigieren. Dein Fortschritt bleibt in diesem Browser gespeichert, du kannst also jederzeit pausieren und später weitermachen.</p></div>
    ${D.stile.length ? `<p class="muted small">Tipp: Schau dir vorher deine Entwürfe an, Frage 4 dreht sich um den Stil.</p>` : ''}` },

  { ok: () => hatText ? !!S.passt : !!S.eigen.trim(), render: () => {
    const fakten = [D.auftrag.length && `<span><b>Projekt:</b> ${esc(D.auftrag.map(a => a === 'Redesign' ? 'Website erneuern' : a).join(', '))}</span>`,
      D.branche && `<span><b>Branche:</b> ${esc(D.branche)}</span>`].filter(Boolean).join('');
    if (!hatText) return `<h2>Erzähl kurz, was du machst</h2><p class="muted">Ein paar Sätze reichen, so wie du es einer Freundin erzählen würdest.</p>
      ${fakten ? `<div class="card"><p class="fakten">${fakten}</p></div>` : ''}
      <label class="f" for="eigen">Was machst du, und für wen?</label><textarea id="eigen" data-k="eigen">${esc(S.eigen)}</textarea>`;
    return `<h2>Stimmt das so?</h2><p class="muted">Das weiß ich bisher über dich und dein Projekt:</p>
      <div class="card">${fakten ? `<p class="fakten">${fakten}</p>` : ''}
      ${D.selbst ? `<p class="quelle">Das hast du geschrieben${B}</p><p class="found">„${esc(D.selbst)}“</p>` : ''}
      ${D.recherche ? `<p class="quelle">Das habe ich gefunden${B}</p><p class="found">${esc(D.recherche)}</p>` : ''}</div>
      ${chips('passt', [PASST, 'Fast – kleine Korrektur', 'Nicht ganz – ich erkläre es'], false, S.passt)}
      <div ${S.passt && S.passt !== PASST ? '' : 'hidden'}><label class="f" for="korrektur">Was sollen wir ändern?</label><textarea id="korrektur" data-k="korrektur">${esc(S.korrektur)}</textarea></div>`;
  } },

  { ok: () => S.ziel.length > 0 || !!S.zielExtra.trim(), render: () => `<h2>Was soll die ${WAS} vor allem für dich tun?</h2>
    <p class="muted">Mehrfachauswahl möglich.${D.ziele.length ? ' Was du uns schon genannt hast, ist angehakt.' : ''}</p>
    ${chips('ziel', einzig([...ZIELE, ...S.ziel]), true, S.ziel)}
    <label class="f" for="zx">Noch ein anderes Ziel?${optional}</label><input type="text" id="zx" data-k="zielExtra" value="${esc(S.zielExtra)}">` },

  { ok: () => S.bereiche.length > 0 || !!S.bereichExtra.trim(), render: () => `<h2>${D.nurApp ? 'Was soll die App können?' : 'Was soll auf die Seite?'}</h2>
    <p class="muted">Ich habe schon angehakt, was ich für sinnvoll halte. Nimm weg oder ergänze, was du möchtest.</p>
    ${chips('bereiche', einzig([...D.bereiche.map(b => b[0]), ...S.bereiche]), true, S.bereiche)}
    <label class="f" for="bx">Fehlt etwas?${optional}</label><input type="text" id="bx" data-k="bereichExtra" value="${esc(S.bereichExtra)}">
    <div id="wz" ${braucht() ? '' : 'hidden'}><label class="f" for="wzi">Nutzt du für Buchungen, Termine oder Verkauf schon ein Programm?${optional}</label><input type="text" id="wzi" data-k="werkzeug" placeholder="z. B. Calendly, Etsy, Shopify oder „noch nichts“" value="${esc(S.werkzeug)}"></div>
    ${D.redesign ? `<label class="f" for="alt">Was soll von deiner jetzigen Website bleiben, und was stört dich daran?${optional}</label><textarea id="alt" data-k="alteSeite">${esc(S.alteSeite)}</textarea>` : ''}` },

  { ok: () => !D.stile.length || !!S.stil, render: () => `<h2>Welcher Stil gefällt dir?</h2>
    ${D.stile.length ? `<p class="muted">Jeder Entwurf öffnet sich mit „ansehen“ in einem neuen Tab. Danach hier einfach antippen.</p>
    <div class="styles">${D.stile.map(s => { const [bg, fg, ak] = (s.farben || []).map(farbe); return `<div class="style">
      <label><input type="radio" name="stil" value="${esc(s.id)}" ${S.stil === s.id ? 'checked' : ''}>
      <div class="pv" ${bg ? `style="background:${bg};color:${fg || '#fff'}"` : ''}><b>Aa</b><i style="width:60%;background:${ak || 'currentColor'}"></i><i style="width:40%;background:${ak || 'currentColor'};opacity:.5"></i></div>
      <div class="t"><strong>${esc(s.nr)} · ${esc(s.name)}</strong>${esc(s.text)}</div></label>
      <a class="ansehen" href="${esc(s.link)}" target="_blank" rel="noopener">ansehen ↗</a></div>`; }).join('')}
      <div class="style unsicher"><label><input type="radio" name="stil" value="unsicher" ${S.stil === 'unsicher' ? 'checked' : ''}>
      <div class="pv"><b>?</b></div><div class="t"><strong>Noch unsicher</strong>Lass uns kurz darüber sprechen</div></label></div></div>`
    : `<p class="muted">Die Entwürfe bekommst du von mir, sobald dieser Fragebogen da ist.</p>`}
    <label class="f" for="vb">Eine ${WAS}, die dir gefällt?${optional}</label><input type="url" id="vb" data-k="vorbild" placeholder="https://" value="${esc(S.vorbild)}">
    <label class="f" for="sn">Was soll auf keinen Fall sein?${optional}</label><input type="text" id="sn" data-k="stilNotiz" placeholder="z. B. zu verspielt, zu dunkel" value="${esc(S.stilNotiz)}">
    <label class="f" for="fe">Hast du schon feste Farben, z. B. aus deinem Logo?${optional}</label><input type="text" id="fe" data-k="farbenEigen" placeholder="z. B. Dunkelgrün und Gold" value="${esc(S.farbenEigen)}">` },

  { render: () => `<h2>Deine Links</h2><p class="muted">Wohin sollen Besucher klicken können, z. B. Instagram, Shop oder Buchung? Ergänze oder streiche einfach.${D.beispiel && D.links.length ? ' (Die vorausgefüllten Links sind Beispiele.)' : ''}</p>
    <div id="links">${S.links.map((l, i) => `<div class="row"><input type="text" aria-label="Bezeichnung" placeholder="z. B. Instagram" data-l="${i}" data-c="0" value="${esc(l[0])}"><input type="url" aria-label="Link" placeholder="https://" data-l="${i}" data-c="1" value="${esc(l[1])}"><button type="button" data-del="${i}" aria-label="Link entfernen">×</button></div>`).join('')}</div>
    <button type="button" class="add" id="addl">+ Link hinzufügen</button>` },

  { ok: () => !!S.fotos && (S.fotos === FOTO_OFFEN || S.rechte) && !!S.logo && !!S.texte, render: () => `<h2>Fotos, Logo & Texte</h2><p class="muted">Gute Fotos machen die halbe ${WAS} aus.</p>
    <p class="f">Fotos</p>${chips('fotos', [FOTO_LINK, FOTO_INSTA, FOTO_OFFEN], false, S.fotos)}
    <div ${S.fotos === FOTO_LINK ? '' : 'hidden'}><label class="f" for="fl">Link zum Ordner (z. B. Google Drive, Dropbox, iCloud)${optional}</label><input type="url" id="fl" data-k="fotoLink" placeholder="https://" value="${esc(S.fotoLink)}"><p class="muted small">Du kannst den Link auch später schicken.</p></div>
    <div class="chips" ${S.fotos && S.fotos !== FOTO_OFFEN ? '' : 'hidden'}><label class="chip box"><input type="checkbox" id="rechte" ${S.rechte ? 'checked' : ''}>Die Fotos sind von mir oder ich darf sie nutzen</label></div>
    <p class="f">Logo</p>${chips('logo', ['Ja, schicke ich mit', 'Nein, Schriftzug reicht', 'Wäre schön, eins zu haben'], false, S.logo)}
    <p class="f">Texte</p>${chips('texte', ['Schreibe ich selbst', 'Bitte schreibt ihr sie', 'Lass uns das zusammen machen'], false, S.texte)}` },

  { btn: 'Fertig – Zusammenfassung', ok: () => (D.nurApp || !!S.domain) && !!S.termin && !!S.ansprache, render: () => `<h2>Zum Schluss</h2><p class="muted">Ganz kurz das Organisatorische.</p>
    ${D.nurApp
      ? `<label class="f" for="an">Hast du schon einen Namen für die App?${optional}</label><input type="text" id="an" data-k="appName" value="${esc(S.appName)}">`
      : `<p class="f">Hast du schon eine eigene Adresse (Domain), z. B. deinname.de?</p>${chips('domain', ['Ja', 'Nein', 'Weiß ich nicht'], false, S.domain)}
        <div ${S.domain === 'Ja' ? '' : 'hidden'}><input type="text" aria-label="Domain" data-k="domainName" placeholder="z. B. deinname.de" value="${esc(S.domainName)}"></div>`}
    <p class="f">Wie sollen die Texte deine Besucher ansprechen?</p>${chips('ansprache', ['Mit „du“', 'Mit „Sie“', 'Ist mir egal'], false, S.ansprache)}
    <p class="f">Bis wann soll ${D.nurApp ? 'die App fertig' : 'die Seite online'} sein?</p>${chips('termin', ['So bald wie möglich', 'In 1–2 Monaten', 'Kein Zeitdruck'], false, S.termin)}
    <label class="f" for="so">Sonst noch etwas?${optional}</label><textarea id="so" data-k="sonst">${esc(S.sonst)}</textarea>` },

  { btn: '', render: () => `<h1>Danke, ${esc(D.vorname)}!</h1>
    <p>${S.gesendet ? `Deine Antworten sind am ${esc(S.gesendet)} abgeschickt worden. Du kannst sie hier noch einmal ansehen oder ändern und erneut senden.` : `Fast geschafft: Schick mir deine Antworten mit einem Klick. Danach mache ich daraus einen ersten Entwurf deiner ${WAS} und melde mich bei dir.`}</p>
    <div class="card"><p style="margin:0"><b>Wie es weitergeht:</b> Sobald der Entwurf steht, zeige ich ihn dir, gern in einem kurzen Termin. Danach folgt ein zweiter, kurzer Schritt für Fotos, Texte, Kontaktdaten sowie Impressum und Datenschutz.</p></div>
    <div class="done"><button class="btn" id="senden" type="button">Antworten absenden</button><button class="btn ghost" id="copy" type="button">Kopieren</button></div>
    <div id="ts"></div>
    <p class="small" id="msg" role="status" aria-live="polite"></p>
    <details><summary>Zusammenfassung ansehen</summary><pre id="out"></pre></details>
    <p class="note">${D.versand.ziel ? 'Deine Antworten werden verschlüsselt an DoLabst gesendet. Zum Schutz vor Spam prüft Cloudflare Turnstile kurz, ob ein Mensch sendet. <a href="/datenschutz/">Datenschutz</a>' : `„Absenden“ öffnet dein Mailprogramm mit einer fertigen Mail an ${esc(D.kontakt.mail)}. Bis dahin liegen deine Antworten nur in diesem Browser.`}</p>` },
];
const FRAGEN = steps.length - 2;

// ---------- Ergebnis: Zusammenfassung als Text (Grundlage für DESIGN.md-Vorschlag, Inhaltsliste und offene Punkte) ----------
function offenePunkte() {
  const o = [];
  if (D.beispiel) o.push('Beispieldaten (Testkunde) – kein echter Auftrag');
  if (!hatText) o.push('Recherche fehlte: Beschreibung des Kunden prüfen');
  if (S.passt && S.passt !== PASST) o.push('Zusammenfassung korrigieren' + (S.korrektur.trim() ? '' : ' (Kunde hat noch nichts dazu geschrieben)'));
  if (S.bereichExtra.trim()) o.push('Zusätzlichen Bereich einplanen: ' + S.bereichExtra.trim());
  if (D.stile.length && S.stil === 'unsicher') o.push('Stil noch offen: kurzes Gespräch');
  S.links.forEach(([n, u]) => { if ((n || u) && !/^https?:\/\/\S+\.\S+/.test(u.trim())) o.push(`Link unvollständig: ${n || '(ohne Namen)'} ${u}`.trim()); });
  if (S.fotos === FOTO_LINK && !S.fotoLink.trim()) o.push('Foto-Link kommt noch');
  if (S.fotos === FOTO_INSTA) o.push('Fotos aus Instagram auswählen und in guter Auflösung anfragen');
  if (S.fotos === FOTO_OFFEN) o.push('Fotos klären (vorhandene Bilder, Fotograf, Bildrechte)');
  if (S.logo === 'Ja, schicke ich mit') o.push('Logo-Datei anfordern (am besten SVG oder PNG)');
  if (S.logo === 'Wäre schön, eins zu haben') o.push('Logo: Angebot für Gestaltung');
  if (S.texte === 'Bitte schreibt ihr sie') o.push('Texte schreiben (Grundlage: Abschnitt 1, beim Kunden freigeben lassen)');
  if (S.texte === 'Lass uns das zusammen machen') o.push('Termin für Texte vereinbaren');
  if (S.texte === 'Schreibe ich selbst') o.push('Texte vom Kunden anfordern (je Bereich in Abschnitt 3)');
  if (!D.nurApp) {
    if (S.domain === 'Nein') o.push('Domain aussuchen und registrieren');
    if (S.domain === 'Weiß ich nicht') o.push('Domain klären');
    if (S.domain === 'Ja' && !S.domainName.trim()) o.push('Domain-Name fehlt');
  } else if (!S.appName.trim()) o.push('App-Name finden');
  if (braucht() && !S.werkzeug.trim()) o.push('Programm für Buchung/Shop klären (Kunde hat keins genannt)');
  o.push('Termin: Entwurf zeigen');
  o.push('Zweite Abfrage nach dem Entwurf: Fotos, Texte, Kontaktdaten für die Seite, Impressum und Datenschutz (liefert der Kunde)');
  return o;
}

function briefing() {
  const st = D.stile.find(s => s.id === S.stil);
  const liste = a => a.length ? a.map(x => `- ${x}`) : ['- (keine Angabe)'];
  const L = [
    `# Fragebogen ${D.kunde}`,
    `code: ${D.code}`, `datum: ${new Date().toLocaleDateString('de-DE')}`,
    `projekt: ${D.auftrag.join(', ') || '-'}`, `branche: ${D.branche || '-'}`,
    ...(D.beispiel ? ['hinweis: BEISPIELDATEN (Testkunde), kein echter Auftrag'] : []), ``,
    `## 1 zusammenfassung`,
    ...(hatText ? [`bestaetigt: ${S.passt}`, `korrektur: ${S.korrektur.trim() || '-'}`] : [`beschreibung_kunde: ${S.eigen.trim()}`]), ``,
    `## 2 ziele`, ...liste([...S.ziel, S.zielExtra.trim()].filter(Boolean)), ``,
    `## 3 inhalte (${D.nurApp ? 'funktionen' : 'bereiche'})`, ...liste([...S.bereiche, S.bereichExtra.trim()].filter(Boolean)),
    ...(braucht() ? [`programm_buchung_shop: ${S.werkzeug.trim() || '-'}`] : []),
    ...(D.redesign ? [`jetzige_seite: ${S.alteSeite.trim() || '-'}`] : []), ``,
    `## 4 stil`, `auswahl: ${st ? `${st.nr} „${st.name}“ (${st.link})` : S.stil === 'unsicher' ? 'noch unsicher' : '-'}`,
    `vorbild: ${S.vorbild.trim() || '-'}`, `vermeiden: ${S.stilNotiz.trim() || '-'}`, `eigene_farben: ${S.farbenEigen.trim() || '-'}`, ``,
    `## 5 links`, ...liste(S.links.filter(l => l[0] || l[1]).map(l => `${l[0] || '?'}: ${l[1] || '?'}`)), ``,
    `## 6 material`, `fotos: ${S.fotos}`, `foto_link: ${S.fotoLink.trim() || '-'}`, `rechte_bestaetigt: ${S.rechte && S.fotos !== FOTO_OFFEN ? 'ja' : 'nein'}`,
    `logo: ${S.logo}`, `texte: ${S.texte}`, ``,
    `## 7 organisatorisches`,
    D.nurApp ? `app_name: ${S.appName.trim() || '-'}` : `domain: ${S.domain}${S.domain === 'Ja' && S.domainName.trim() ? ' (' + S.domainName.trim() + ')' : ''}`,
    `ansprache: ${S.ansprache}`, `termin: ${S.termin}`, `sonstiges: ${S.sonst.trim() || '-'}`, ``,
    `## offene punkte`, ...liste(offenePunkte()),
  ];
  return L.join('\n');
}

// ---------- Anzeige ----------
function render() {
  const s = steps[S.step];
  app.innerHTML = `<section class="step">${s.render()}</section>`;
  const ende = S.step === steps.length - 1;
  bar.style.width = (ende ? 100 : S.step === 0 ? 0 : (S.step / (FRAGEN + 1)) * 100) + '%';
  count.textContent = S.step > 0 && !ende ? `Frage ${S.step} von ${FRAGEN}` : '';
  back.hidden = S.step === 0;
  next.hidden = s.btn === '';
  next.textContent = s.btn || 'Weiter';
  upd();
  if (ende) fertig();
  const h = app.querySelector('h1,h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  window.scrollTo(0, 0);
}
function upd() { const s = steps[S.step]; next.disabled = !!s.ok && !s.ok(); }
const NEU_ZEICHNEN = ['passt', 'fotos', 'domain'];

app.addEventListener('change', e => {
  const t = e.target;
  if (t.type === 'radio') { S[t.name] = t.value; save(); if (NEU_ZEICHNEN.includes(t.name)) { render(); app.querySelector(`input[name="${t.name}"]:checked`)?.focus(); } else upd(); return; }
  if (t.type === 'checkbox') {
    if (t.id === 'rechte') S.rechte = t.checked;
    else { const arr = S[t.name], i = arr.indexOf(t.value); if (t.checked && i < 0) arr.push(t.value); if (!t.checked && i >= 0) arr.splice(i, 1); }
    const wz = $('wz'); if (wz) wz.hidden = !braucht();
    save(); upd();
  }
});
app.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.k) { S[t.dataset.k] = t.value; save(); upd(); }
  if (t.dataset.l !== undefined) { S.links[+t.dataset.l][+t.dataset.c] = t.value; save(); }
});
app.addEventListener('click', e => {
  const t = e.target;
  if (t.id === 'addl') { S.links.push(['', '']); save(); render(); const ins = app.querySelectorAll('#links input'); ins[ins.length - 2]?.focus(); }
  if (t.dataset.del !== undefined) { S.links.splice(+t.dataset.del, 1); save(); render(); }
});
next.addEventListener('click', () => { if (!next.disabled && S.step < steps.length - 1) { S.step++; save(); render(); } });
back.addEventListener('click', () => { if (S.step > 0) { S.step--; save(); render(); } });

// ---------- Absenden ----------
// Ohne Worker: fertige Mail. Mit Worker (VERSAND in src/lib/fragebogen.ts): direkt senden, Mail als Ausweg.
function fertig() {
  const text = briefing(), msg = $('msg'), knopf = $('senden');
  $('out').textContent = text;
  const betreff = `Fragebogen ${D.kunde} (${D.code})`;
  const mailto = `mailto:${D.kontakt.mail}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`;
  const gesendet = () => { S.gesendet = new Date().toLocaleDateString('de-DE'); save(); };

  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text); msg.textContent = `Kopiert! Jetzt einfach in eine Mail an ${D.kontakt.mail} einfügen.`; }
    catch (e) { $('out').closest('details').open = true; const r = document.createRange(); r.selectNodeContents($('out')); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); msg.textContent = 'Der Text ist markiert. Bitte mit Strg+C bzw. ⌘+C kopieren.'; }
  });

  const echt = !!(D.versand.ziel && D.versand.turnstile);
  if (!echt) {
    knopf.addEventListener('click', () => {
      gesendet(); location.href = mailto;
      msg.innerHTML = `Dein Mailprogramm öffnet sich mit der fertigen Mail. Bitte dort noch auf „Senden“ tippen. Öffnet sich nichts? Dann „Kopieren“ und an <b>${esc(D.kontakt.mail)}</b> schicken.`;
    });
    return;
  }
  // Turnstile erst jetzt laden, also nur, wenn jemand wirklich absenden will
  let token = '', tsId = null;
  window.dlTs = () => { tsId = turnstile.render('#ts', { sitekey: D.versand.turnstile, appearance: 'interaction-only', language: 'de',
    callback: t => { token = t; }, 'expired-callback': () => { token = ''; }, 'error-callback': () => { token = ''; } }); };
  if (!window.turnstile) { const sc = document.createElement('script'); sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=dlTs'; sc.async = true; document.head.append(sc); }
  else window.dlTs();
  knopf.addEventListener('click', async () => {
    if (!token) { msg.textContent = 'Einen Moment, die Spam-Prüfung läuft noch. Bitte gleich noch einmal tippen.'; return; }
    knopf.disabled = true; msg.textContent = 'Wird gesendet …';
    try {
      const a = await fetch(D.versand.ziel, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ typ: 'fragebogen', code: D.code, kunde: D.kunde, vorname: D.vorname, text, token }) });
      if (!a.ok) throw new Error(String(a.status));
      gesendet(); knopf.textContent = 'Gesendet ✓';
      msg.textContent = 'Angekommen, danke! Ich melde mich in den nächsten Tagen bei dir.';
    } catch (e) {
      knopf.disabled = false; token = ''; if (window.turnstile && tsId !== null) turnstile.reset(tsId);
      msg.innerHTML = `Das Senden hat gerade nicht geklappt. <a href="${esc(mailto)}">Stattdessen per Mail senden</a>`;
    }
  });
}

if (S.step >= steps.length) S.step = 0;
render();
}
