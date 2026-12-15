{
// Startseite dolabst.de: Scroll-Animationen, Website als App (PWA), Anfrageformular.
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const klemm = v => Math.min(1, Math.max(0, v));
const glatt = t => t * t * (3 - 2 * t);

/* ---------- 1. Startbild: erst läuft nur die Animation, die Seite steht still ---------- */
// Der Startbereich bleibt beim Scrollen stehen (sticky), bis das iPhone sich aufgerichtet hat
// und die Beispiel-Website nach vorn gekommen ist. Danach scrollt die Seite normal weiter.
const pin = $('.hero-pin'), hero = $('.hero'), kopf = $('body > header');
const ph = $('.hero .phone'), wi = $('.hero .win'), hinweis = $('.scroll-hinweis');
let strecke = 0, oben = 0, ende = 1;
function messen() {
  if (!pin || ruhig) return;
  // Startbereich ist genau so hoch wie der sichtbare Bereich unter der Kopfzeile und steht ab dem ersten Pixel still
  const kh = getComputedStyle(kopf).position.includes('sticky') ? kopf.offsetHeight : 0;
  hero.classList.add('fest');
  hero.style.height = (innerHeight - kh) + 'px';
  oben = kh;
  strecke = Math.round(innerHeight * .85);
  hero.style.top = oben + 'px';
  pin.style.height = (innerHeight - kh + strecke) + 'px';
  ende = Math.max(1, pin.getBoundingClientRect().top + scrollY - oben + strecke);
}
function heldZeichnen() {
  if (!ph) return;
  const p = ruhig || !strecke ? 1 : klemm(scrollY / ende);
  const a = glatt(klemm(p / .75));                     // iPhone richtet sich auf, Website kommt nach vorn
  ph.style.transform = `translate(${8 * (1 - a) + 26 * a}px,${10 * (1 - a) + 18 * a}px) rotate(${14 * (1 - a)}deg) scale(${1 - .1 * a})`;
  ph.style.zIndex = a > .4 ? 1 : 3; wi.style.zIndex = a > .4 ? 3 : 1;
  wi.style.transform = `scale(${1 + .12 * a}) translateX(${4 * a}%)`;
  wi.style.boxShadow = `0 0 0 1px var(--s3),0 ${30 + 20 * a}px ${60 + 40 * a}px -30px rgba(20,30,90,${.35 + .2 * a})`;
  $$('.k-karten > div').forEach((k, i) => {        // Karten der Beispielseite kommen nacheinander dazu
    const q = ruhig ? 1 : glatt(klemm((p - .45 - i * .12) / .25));
    k.style.opacity = .25 + .75 * q; k.style.transform = `translateY(${(1 - q) * 14}px)`;
  });
  if (hinweis) hinweis.style.opacity = ruhig ? 0 : 1 - klemm(p / .12);
}

/* ---------- 2. Weitere Animationen folgen direkt dem Scrollen ---------- */
const ol = $('ol.steps'), schritte = ol ? [...ol.querySelectorAll('li')] : [];
if (ol && !ruhig) ol.classList.add('zeigen');
const box = $('.web-band .gets-box'), haken = box ? [...box.querySelectorAll('li')] : [];
if (box && !ruhig) box.classList.add('anim');
const wz = $('.ms-wz');
// Alle übrigen Einblendungen (Überschriften, Karten, Formular): Fortschritt = Position beim Scrollen, rückwärts baut sich alles zurück
const einbl = ruhig ? [] : $$('.rv').filter(x => !x.closest('.hero, ol.steps') && !x.classList.contains('gets-box'));
einbl.forEach(x => x.classList.add('rs'));
const pwaIcon = $('.pwa-icon'), pwaDemo = $('.pwa-demo');
function scrollZeichnen() {
  const h = innerHeight;
  if (ol && !ruhig) {
    let n = 0;
    schritte.forEach(li => {
      const q = glatt(klemm((h * .9 - li.getBoundingClientRect().top) / (h * .28)));
      li.style.setProperty('--p', q); n += q;
    });
    ol.style.setProperty('--linie', klemm((n - 1) / (schritte.length - 1)));
  }
  if (box && !ruhig) {
    box.style.setProperty('--p', glatt(klemm((h * .95 - box.getBoundingClientRect().top) / (h * .3))));
    haken.forEach(li => li.style.setProperty('--p', glatt(klemm((h * .8 - li.getBoundingClientRect().top) / (h * .16)))));
    const note = box.querySelector('.gets-note');
    if (note) note.style.setProperty('--p', glatt(klemm((h * .85 - note.getBoundingClientRect().top) / (h * .15))));
  }
  for (const x of einbl) x.style.setProperty('--p', glatt(klemm((h * .97 - x.getBoundingClientRect().top) / (h * .22))));
  if (pwaIcon && !ruhig) {   // Symbol „landet“ auf dem Home-Bildschirm, während man zum App-Bereich scrollt
    const q = klemm((h * .7 - pwaDemo.getBoundingClientRect().top) / (h * .25));
    pwaIcon.style.setProperty('--ip', q < 1 ? glatt(q) * 1.08 : 1);
  }
  if (wz && !ruhig) wz.style.setProperty('--wz-y', (Math.min(Math.max(0, scrollY - strecke), h) * .08) + 'px');
}
let raf = 0;
const zeichnen = () => { raf = 0; heldZeichnen(); scrollZeichnen(); };
addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(zeichnen); }, { passive: true });
addEventListener('resize', () => { messen(); zeichnen(); });
messen(); zeichnen();
if (document.fonts) document.fonts.ready.then(() => { messen(); zeichnen(); });


/* ---------- Sanftes Scrollen zu Abschnitten (Menü, Logo, Knöpfe) ---------- */
// Statt hart zu springen gleitet die Seite zum Ziel: ruhiger Start, ruhiges Ende, Dauer je nach Strecke.
function gleiten(zielY, fertig) {
  const start = scrollY, weg = zielY - start;
  if (ruhig || Math.abs(weg) < 2) { scrollTo(0, zielY); fertig?.(); return; }
  const dauer = Math.min(1400, Math.max(550, Math.abs(weg) * .45)), t0 = performance.now();
  const kurve = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  let abbruch = false; const stopp = () => { abbruch = true; };
  addEventListener('wheel', stopp, { passive: true, once: true }); addEventListener('touchstart', stopp, { passive: true, once: true });
  const schritt = jetzt => {
    if (abbruch) return;
    const t = Math.min(1, (jetzt - t0) / dauer);
    scrollTo(0, start + weg * kurve(t));
    if (t < 1) requestAnimationFrame(schritt); else { removeEventListener('wheel', stopp); removeEventListener('touchstart', stopp); fertig?.(); }
  };
  requestAnimationFrame(schritt);
}
function zuAbschnitt(id, fertig) {
  if (!id) { gleiten(0, fertig); history.replaceState(null, '', location.pathname + location.search); return; }
  const el = document.getElementById(id); if (!el) return;
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  gleiten(Math.max(0, el.getBoundingClientRect().top + scrollY - pad + 1), fertig);
  history.replaceState(null, '', '#' + id);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  const h = a.getAttribute('href');
  if (h === '/' && location.pathname === '/') { e.preventDefault(); zuAbschnitt(''); return; }   // Logo: sanft nach oben
  if (h.startsWith('#') && h.length > 1 && document.getElementById(h.slice(1))) {
    e.preventDefault(); zuAbschnitt(h.slice(1), () => { const z = document.getElementById(h.slice(1)); z.setAttribute('tabindex', '-1'); z.focus({ preventScroll: true }); });
  }
});

/* ---------- 3. Website als App (PWA) ---------- */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
const knopf = $('#installieren'), hilfe = $('#pwa-hilfe');
let angebot = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); angebot = e; });
const alsApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const zeigeHilfe = html => { hilfe.innerHTML = html; hilfe.hidden = false; };
if (knopf && alsApp) { knopf.textContent = 'Läuft gerade als App ✓'; knopf.disabled = true; }
knopf?.addEventListener('click', async () => {
  if (angebot) {
    angebot.prompt();
    const { outcome } = await angebot.userChoice; angebot = null;
    zeigeHilfe(outcome === 'accepted' ? '<b>Fertig!</b> DoLabst liegt jetzt bei deinen Apps.' : 'Kein Problem, du kannst es jederzeit wieder versuchen.');
    return;
  }
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) zeigeHilfe('<b>So geht es auf iPhone und iPad:</b><ol><li>Tippe unten (oder oben) auf <b>Teilen</b> <span class="sym">⬆︎</span></li><li>Wähle <b>Zum Home-Bildschirm</b></li><li>Tippe auf <b>Hinzufügen</b></li></ol>');
  else if (/Safari/.test(ua) && !/Chrome|Chromium|Edg/.test(ua)) zeigeHilfe('<b>So geht es in Safari auf dem Mac:</b> Menü <b>Ablage</b> → <b>Zum Dock hinzufügen</b>.');
  else if (/Firefox/.test(ua)) zeigeHilfe('<b>Firefox</b> kann Websites am Computer nicht als App installieren. Am Handy: Menü <b>⋮</b> → <b>Zum Startbildschirm hinzufügen</b>. Am Computer klappt es in Chrome, Edge oder Safari.');
  else zeigeHilfe('<b>So geht es:</b> Im Browser-Menü <b>⋮</b> auf <b>App installieren</b> oder <b>Zum Startbildschirm hinzufügen</b> tippen.');
});

/* ---------- 4. Anfrageformular ---------- */
const f = $('#f'), msg = $('#msg');
if (f) {
  // Branchen mit passenden Vorschlägen für „Ich möchte …“
  const BRANCHEN = {   // je Branche drei klare Punkte für „Wichtig ist mir …“
    'Creator & Influencer': { was: 'z. B. Reels über vegane Küche', w: ['Kooperationen zeigen', 'alle Links an einem Ort', 'Merch oder Produkte'] },
    'Handwerk': { was: 'z. B. Tischlerei für Einbaumöbel', w: ['Leistungen zeigen', 'Fotos meiner Arbeiten', 'Anfragen bekommen'] },
    'Gastronomie': { was: 'z. B. Café mit Frühstück', w: ['Speisekarte', 'Öffnungszeiten', 'Tischreservierung'] },
    'Gesundheit & Therapie': { was: 'z. B. Praxis für Physiotherapie', w: ['Termine online buchen', 'Leistungen erklären', 'Team vorstellen'] },
    'Beauty & Wellness': { was: 'z. B. Kosmetikstudio', w: ['Termine online buchen', 'Preisliste', 'Bildergalerie'] },
    'Sport & Coaching': { was: 'z. B. Yogakurse und Personal Training', w: ['Kurse und Termine', 'online buchen', 'Angebote und Pakete'] },
    'Kunst, Design & Foto': { was: 'z. B. Hochzeitsfotografie', w: ['Portfolio', 'Werke verkaufen', 'Aufträge bekommen'] },
    'Handel & Shop': { was: 'z. B. Laden für Wohnaccessoires', w: ['Onlineshop', 'Sortiment zeigen', 'Öffnungszeiten'] },
    'Beratung & Dienstleistung': { was: 'z. B. Steuerberatung für Selbstständige', w: ['Leistungen erklären', 'Termine vereinbaren', 'Vertrauen aufbauen'] },
    'Verein & Initiative': { was: 'z. B. Sportverein mit Jugendabteilung', w: ['Termine und Neuigkeiten', 'Mitglieder gewinnen', 'Spenden sammeln'] },
    'Andere': { was: 'Ein Satz reicht', w: ['Angebot vorstellen', 'Termine buchen', 'Bilder zeigen'] },
  };
  const chip = (name, v, typ = 'checkbox') => `<label><input type="${typ}" name="${name}" value="${v}"><span>${v}</span></label>`;
  const branche = $('#branche'), wuensche = $('#wuensche'), was = $('#was');
  branche.innerHTML = Object.keys(BRANCHEN).map(b => chip('branche', b, 'radio')).join('');
  const gewaehlt = name => $$(`#f input[name="${name}"]:checked`).map(x => x.value);
  function wuenscheZeigen() {
    const alt = new Set(gewaehlt('w'));
    const b = gewaehlt('branche')[0], art = gewaehlt('art');
    const liste = [...new Set([...BRANCHEN[b || 'Andere'].w, 'Inhalte selbst ändern', ...(art.includes('Redesign') ? ['bisherige Inhalte übernehmen'] : []), ...alt])];
    wuensche.innerHTML = liste.map(v => chip('w', v)).join('');
    wuensche.querySelectorAll('input').forEach(i => { i.checked = alt.has(i.value); });
    was.placeholder = b ? BRANCHEN[b].was : 'Ein Satz reicht';
    $('#branche-sonst-w').hidden = b !== 'Andere';
    const erste = $('#links input');   // Bei „Website erneuern“ zuerst nach der jetzigen Seite fragen
    if (erste) erste.placeholder = art.includes('Redesign') ? 'Adresse deiner jetzigen Website' : 'z. B. instagram.com/deinname oder @deinname';
  }
  f.addEventListener('change', e => {
    const t = e.target;
    if (t.name === 'art' && t.checked && ['Neue Website', 'Redesign'].includes(t.value)) {   // entweder neue oder bestehende Website
      const anders = f.querySelector(`input[name="art"][value="${t.value === 'Redesign' ? 'Neue Website' : 'Redesign'}"]`);
      if (anders) anders.checked = false;
    }
    if (['art', 'branche'].includes(t.name)) wuenscheZeigen();
  });

  // Andere Stellen der Seite können eine Auswahl vormerken (z. B. „Deine App“ im iPhone)
  const vormerken = art => { const i = f.querySelector(`input[name="art"][value="${art}"]`); if (i && !i.checked) { i.checked = true; wuenscheZeigen(); } };
  $$('[data-art]').forEach(a => a.addEventListener('click', () => vormerken(a.dataset.art)));
  const start = $('#start');
  $('.deine-app')?.addEventListener('click', ev => {
    ev.preventDefault(); ev.stopPropagation(); vormerken('Smartphone-App');
    start.classList.remove('da-ziel');
    zuAbschnitt('start', () => { start.classList.add('da-ziel'); $('#name')?.focus({ preventScroll: true }); });
  });

  // --- Feldprüfung ---
  const fehler = (feld, text, ziel) => {
    const p = ziel || $('#' + feld.id + '-f');
    feld.setAttribute('aria-invalid', text ? 'true' : 'false');
    if (p) p.innerHTML = text || '';
    return !text;
  };
  function nameFehler(v) {
    if (!v) return 'Bitte gib deinen Namen an.';
    if (/[0-9@/\\:_#*+=<>{}[\]]/.test(v)) return 'Bitte nur Buchstaben, Leerzeichen, Bindestrich oder Punkt.';
    if (!/^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u.test(v)) return 'Bitte nur Buchstaben, Leerzeichen, Bindestrich oder Punkt.';
    const b = v.replace(/[^\p{L}]/gu, '');
    if (b.length < 2) return 'Bitte gib deinen Namen an, mindestens zwei Buchstaben.';
    if (/^(.)\1+$/iu.test(b) || /(\p{L})\1\1\1/iu.test(b)) return 'Das sieht noch nicht nach einem Namen aus.';
    if (/[bcdfghjklmnpqrstvwxzß]{6,}/iu.test(b) && !/[aeiouyäöüéèáàíóú]/iu.test(b)) return 'Das sieht noch nicht nach einem Namen aus.';
    return '';
  }
  // Häufige Mail-Anbieter, um Tippfehler zu erkennen (nur Vorschlag, nichts wird gesendet)
  const ANBIETER = ['gmail.com', 'googlemail.com', 'gmx.de', 'gmx.net', 'gmx.at', 'gmx.ch', 'web.de', 't-online.de', 'outlook.com', 'outlook.de', 'hotmail.com', 'hotmail.de', 'live.de', 'live.com', 'icloud.com', 'me.com', 'mac.com', 'yahoo.com', 'yahoo.de', 'freenet.de', 'posteo.de', 'mailbox.org', 'aol.com', 'online.de', 'arcor.de', 'proton.me', 'protonmail.com', 'dolabst.de'];
  const abstand = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length]; };
  function mailVorschlag(v) {
    const [lokal, dom] = v.toLowerCase().split('@'); if (!dom || ANBIETER.includes(dom)) return '';
    const t = dom.replace(/\.(con|cpm|cm|om|comm|dee|ed|de\.|dr)$/, m => ({ '.con': '.com', '.cpm': '.com', '.cm': '.com', '.om': '.com', '.comm': '.com', '.dee': '.de', '.ed': '.de', '.de.': '.de', '.dr': '.de' }[m]));
    let best = ANBIETER.includes(t) ? t : '', bd = 3;
    if (!best) for (const a of ANBIETER) { const d = abstand(t, a); if (d < bd) { bd = d; best = a; } }
    if (!best && t !== dom) best = t;
    return best ? lokal + '@' + best : '';
  }
  function mailFehler(v) {
    if (!v) return 'Bitte gib deine E-Mail-Adresse an, damit wir antworten können.';
    if (/\s/.test(v)) return 'Bitte ohne Leerzeichen.';
    const at = v.split('@');
    if (at.length !== 2) return 'Eine E-Mail-Adresse enthält genau ein @, z. B. name@anbieter.de.';
    const [lokal, dom] = at;
    if (!lokal || lokal.length > 64 || /^\.|\.$|\.\./.test(lokal) || !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(lokal)) return 'Der Teil vor dem @ ist nicht gültig.';
    if (!/^([A-Za-z0-9äöü](?:[A-Za-z0-9äöü-]{0,61}[A-Za-z0-9äöü])?\.)+[A-Za-z]{2,24}$/i.test(dom)) return 'Nach dem @ fehlt ein gültiger Anbieter, z. B. gmx.de.';
    if (/^(example|beispiel|test|domain|email|mail)\.[a-z]+$/i.test(dom) && !/^mail\.de$/i.test(dom)) return 'Bitte deine echte E-Mail-Adresse angeben.';
    return '';
  }
  const name = $('#name'), mail = $('#mail');
  const pruefeName = () => fehler(name, nameFehler(name.value.trim().replace(/\s+/g, ' ')));
  function pruefeMail() {
    const v = mail.value.trim(), t = mailFehler(v);
    if (t) return fehler(mail, t);
    const vor = mailVorschlag(v);
    fehler(mail, '');
    if (vor) $('#mail-f').innerHTML = `<span class="tipp">Meintest du <button type="button" class="vorschlag">${vor.replace(/[<>&"]/g, '')}</button>?</span>`;
    return true;
  }
  $('#mail-f').addEventListener('click', e => { const b = e.target.closest('.vorschlag'); if (b) { mail.value = b.textContent; pruefeMail(); mail.focus(); } });
  name.addEventListener('blur', () => name.value && pruefeName());
  mail.addEventListener('blur', () => mail.value && pruefeMail());
  name.addEventListener('input', () => name.getAttribute('aria-invalid') === 'true' && pruefeName());
  mail.addEventListener('input', () => mail.getAttribute('aria-invalid') === 'true' && pruefeMail());

  // --- Links: einer oder mehrere, jeweils geprüft und erkannt ---
  const ARTEN = [[/(^|\.)instagram\.com$/, 'Instagram', true], [/(^|\.)tiktok\.com$/, 'TikTok', true], [/(^|\.)(youtube\.com|youtu\.be)$/, 'YouTube', true],
    [/(^|\.)(facebook\.com|fb\.com)$/, 'Facebook', true], [/(^|\.)linkedin\.com$/, 'LinkedIn', true], [/(^|\.)(x\.com|twitter\.com)$/, 'X', true], [/(^|\.)threads\.(net|com)$/, 'Threads', true],
    [/(^|\.)pinterest\.[a-z.]+$/, 'Pinterest', true], [/(^|\.)etsy\.com$/, 'Etsy-Shop', true], [/(^|\.)(linktr\.ee|linkin\.bio)$/, 'Link-Sammlung', true],
    [/(^|\.)myshopify\.com$/, 'Shop', false], [/(^|\.)(spotify\.com|soundcloud\.com)$/, 'Musik', true], [/(^|\.)twitch\.tv$/, 'Twitch', true], [/(^|\.)(google\.[a-z.]+|goo\.gl|maps\.app\.goo\.gl)$/, 'Google-Profil', false]];
  function linkPruefen(roh) {
    let v = roh.trim(); if (!v) return { leer: true };
    if (/^@[A-Za-z0-9._]{1,30}$/.test(v)) return { url: 'https://instagram.com/' + v.slice(1), art: 'Instagram' };
    if (/\s/.test(v)) return { fehler: 'Bitte ohne Leerzeichen, ein Link pro Feld.' };
    if (/^[^/]+@[^/]+\.[a-z]+$/i.test(v)) return { fehler: 'Das ist eine E-Mail-Adresse, hier bitte einen Link.' };
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v.replace(/^\/+/, '');
    let u; try { u = new URL(v); } catch { return { fehler: 'Das sieht nicht nach einem Link aus, z. B. instagram.com/deinname.' }; }
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    if (!/^([a-z0-9äöü](?:[a-z0-9äöü-]*[a-z0-9äöü])?\.)+([a-z]{2,24}|xn--[a-z0-9-]+)$/.test(host)) return { fehler: 'Die Adresse ist unvollständig, z. B. deine-seite.de.' };
    if (/^(example|beispiel|test)\./.test(host)) return { fehler: 'Bitte deinen echten Link eintragen.' };
    const t = ARTEN.find(([re]) => re.test(host));
    if (t && t[2] && u.pathname.replace(/\/+$/, '') === '' && !/youtu\.be|linktr|linkin/.test(host)) return { fehler: `Bitte den Link zu deinem ${t[1]}-Profil, z. B. ${host}/deinname.` };
    return { url: u.href.replace(/\/$/, ''), art: t ? t[1] : 'Website' };
  }
  const links = $('#links'), mehr = $('#link-mehr'), MAX = 5;
  function linkZeile(fokus) {
    const n = links.children.length + 1, d = document.createElement('div'); d.className = 'link-zeile';
    d.innerHTML = `<div class="link-feld"><input class="link" inputmode="url" autocapitalize="none" spellcheck="false" maxlength="300" aria-label="Link ${n}" placeholder="${n === 1 ? 'z. B. instagram.com/deinname oder @deinname' : 'Weiterer Link'}"><span class="link-art" aria-live="polite"></span>${n > 1 ? '<button type="button" class="link-weg" aria-label="Link entfernen">×</button>' : ''}</div><p class="feld-f"></p>`;
    links.append(d); if (fokus) d.querySelector('input').focus(); mehrZeigen();
  }
  function zeilePruefen(z, streng) {
    const i = z.querySelector('input'), r = linkPruefen(i.value), art = z.querySelector('.link-art');
    const doppelt = r.url && [...links.querySelectorAll('input')].some(x => x !== i && x.dataset.url === r.url && x.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_FOLLOWING);
    i.dataset.url = r.url || '';
    art.textContent = r.art ? '✓ ' + r.art : '';
    if (!streng && r.fehler) return fehler(i, '', z.querySelector('.feld-f')) && false;
    return fehler(i, r.fehler || (doppelt ? 'Diesen Link hast du schon eingetragen.' : ''), z.querySelector('.feld-f'));
  }
  function mehrZeigen() {
    const z = [...links.children], letzte = z[z.length - 1]?.querySelector('input');
    mehr.hidden = z.length >= MAX || !letzte || !linkPruefen(letzte.value).url;
  }
  links.addEventListener('input', e => { const z = e.target.closest('.link-zeile'); zeilePruefen(z, e.target.getAttribute('aria-invalid') === 'true'); mehrZeigen(); });
  links.addEventListener('focusout', e => { const z = e.target.closest('.link-zeile'); if (z && e.target.matches('input')) zeilePruefen(z, true); });
  links.addEventListener('click', e => { if (e.target.matches('.link-weg')) { e.target.closest('.link-zeile').remove(); mehrZeigen(); links.querySelector('input:last-of-type')?.focus(); } });
  mehr.addEventListener('click', () => linkZeile(true));
  linkZeile(false);
  wuenscheZeigen();

  // --- Versand ---
  // Echtes Formular: Cloudflare Worker (worker/anfrage.js) + Turnstile + Resend.
  // Solange hier nichts eingetragen ist, öffnet das Formular wie bisher eine fertige Mail (mailto).
  const FORMULAR = {
    ziel: '',        // Adresse des Workers, z. B. 'https://anfrage.dolabst.de'
    turnstile: '',   // Turnstile „Site Key“ (öffentlich), z. B. '0x4AAAAAAA…'
  };
  const echt = !!(FORMULAR.ziel && FORMULAR.turnstile);
  let token = '', tsId = null;
  if (echt) {
    $('#ok-text').innerHTML = 'Deine Anfrage wird verschlüsselt an uns gesendet. Zum Schutz vor Spam prüft Cloudflare Turnstile kurz im Hintergrund, ob ein Mensch schreibt. <a href="/datenschutz/">Datenschutz</a>';
    // Turnstile erst laden, wenn jemand das Formular wirklich benutzt (nicht schon beim Seitenaufruf)
    const laden = () => {
      window.dlTs = () => { tsId = turnstile.render('#ts', { sitekey: FORMULAR.turnstile, appearance: 'interaction-only', language: 'de',
        callback: t => { token = t; }, 'expired-callback': () => { token = ''; }, 'error-callback': () => { token = ''; } }); };
      const sc = document.createElement('script');
      sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=dlTs'; sc.async = true;
      document.head.append(sc);
    };
    f.addEventListener('focusin', laden, { once: true });
  }

  // Unsichtbarer Zusatzschutz: verstecktes Feld + echte Bedienung
  let mensch = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach(t => f.addEventListener(t, () => { mensch = true; }, { passive: true, once: true }));

  // Angaben sammeln: dieselbe Form, die der Worker erwartet
  function daten() {
    const v = id => $('#' + id).value.trim();
    let br = gewaehlt('branche')[0] || ''; if (br === 'Andere' && v('branche-sonst')) br = v('branche-sonst');
    return { name: v('name').replace(/\s+/g, ' '), mail: v('mail'), art: gewaehlt('art'), branche: br, was: v('was'),
      links: [...links.querySelectorAll('input')].filter(i => i.dataset.url).map(i => [linkPruefen(i.value).art, i.dataset.url]),
      wuensche: gewaehlt('w'), noch: v('noch') };
  }
  // Gleicher Aufbau wie im Worker: oben lesbar, unten als Vorlage für den Fragebogen (Schritt 2)
  function mailText(d) {
    const web = d.links.find(l => l[0] === 'Website');
    return `Name: ${d.name}
E-Mail: ${d.mail}
Auftrag: ${d.art.join(', ') || '-'}
Branche: ${d.branche || '-'}
Was ich mache: ${d.was || '-'}
Links:
${d.links.map(l => `- ${l[0]}: ${l[1]}`).join('\n') || '-'}
Wichtig ist mir: ${d.wuensche.join(', ') || '-'}
Sonst noch: ${d.noch || '-'}

--- Vorlage für den Fragebogen (Schritt 2) ---
vorname:${JSON.stringify(d.name.split(' ')[0])},
auftrag:${JSON.stringify(d.art.join(', '))},
branche:${JSON.stringify(d.branche)},
gefunden:${JSON.stringify(d.was)},
ziele:${JSON.stringify(d.wuensche)},
links:${JSON.stringify(d.links)},
domain:${JSON.stringify(web ? new URL(web[1]).hostname.replace(/^www\./, '') : '')}`;
  }
  const perMail = d => 'mailto:kontakt@dolabst.de?subject=' + encodeURIComponent('Projektanfrage: ' + d.name) + '&body=' + encodeURIComponent(mailText(d));

  const knopfS = $('#senden');
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const ok = [pruefeName(), pruefeMail(), ...[...links.children].map(z => zeilePruefen(z, true))];
    if (ok.includes(false)) {
      msg.textContent = 'Bitte prüf die markierten Felder.';
      f.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    if ($('#firma-web').value || !mensch) { msg.textContent = 'Danke!'; return; } // Bots: still ignorieren
    const d = daten();
    if (!echt) {
      location.href = perMail(d);
      msg.textContent = 'Dein Mailprogramm öffnet sich. Falls nicht: Schreib direkt an kontakt@dolabst.de.';
      return;
    }
    if (!token) { msg.textContent = 'Einen Moment, die Spam-Prüfung läuft noch. Bitte gleich noch einmal senden.'; return; }
    knopfS.disabled = true; msg.textContent = 'Wird gesendet …';
    try {
      const a = await fetch(FORMULAR.ziel, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, token, hp: $('#firma-web').value }) });
      if (!a.ok) throw new Error(String(a.status));
      f.innerHTML = `<div class="danke"><span class="danke-haken" aria-hidden="true"></span><h3>Danke, ${d.name.split(' ')[0].replace(/[<>&"]/g, '')}!</h3><p>Deine Anfrage ist bei uns angekommen. Wir melden uns in den nächsten Tagen bei dir.</p></div>`;
    } catch {
      knopfS.disabled = false; token = ''; if (window.turnstile && tsId !== null) turnstile.reset(tsId);
      msg.innerHTML = `Das Senden hat gerade nicht geklappt. <a href="${perMail(d).replace(/"/g, '&quot;')}">Stattdessen per Mail senden</a>`;
    }
  });
}
}
