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
let strecke = 0, oben = 0;
function messen() {
  if (!pin || ruhig) return;
  hero.style.top = '0px'; pin.style.height = ''; hero.style.minHeight = '';
  const kh = getComputedStyle(kopf).position === 'sticky' ? kopf.offsetHeight : 0;
  if (kh) hero.style.minHeight = (innerHeight - kh) + 'px';   // Computer: Startbild füllt den Bildschirm
  oben = Math.min(kh, innerHeight - hero.offsetHeight);
  strecke = Math.round(innerHeight * .85);
  hero.style.top = oben + 'px';
  pin.style.height = (hero.offsetHeight + strecke) + 'px';
}
function heldZeichnen() {
  if (!ph) return;
  const p = ruhig || !strecke ? 1 : klemm((oben - pin.getBoundingClientRect().top) / strecke);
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
  if (wz && !ruhig) wz.style.setProperty('--wz-y', (Math.min(Math.max(0, scrollY - strecke), h) * .08) + 'px');
}
let raf = 0;
const zeichnen = () => { raf = 0; heldZeichnen(); scrollZeichnen(); };
addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(zeichnen); }, { passive: true });
addEventListener('resize', () => { messen(); zeichnen(); });
messen(); zeichnen();
if (document.fonts) document.fonts.ready.then(() => { messen(); zeichnen(); });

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
  const BRANCHEN = {
    'Creator & Influencer': { was: 'z. B. Reels über vegane Küche', w: ['Kooperationen zeigen', 'ein Media-Kit anbieten', 'meine Links bündeln', 'Merch verkaufen', 'einen Newsletter starten'] },
    'Handwerk': { was: 'z. B. Tischlerei für Einbaumöbel', w: ['Leistungen zeigen', 'Projektfotos zeigen', 'Angebote anfragen lassen', 'mein Einsatzgebiet zeigen'] },
    'Gastronomie': { was: 'z. B. Café mit Frühstück', w: ['die Speisekarte zeigen', 'Öffnungszeiten zeigen', 'Tische reservieren lassen', 'Events ankündigen', 'Gutscheine verkaufen'] },
    'Gesundheit & Therapie': { was: 'z. B. Praxis für Physiotherapie', w: ['Termine online buchen lassen', 'Leistungen erklären', 'das Team vorstellen', 'Anfahrt und Zeiten zeigen'] },
    'Beauty & Wellness': { was: 'z. B. Kosmetikstudio', w: ['Termine online buchen lassen', 'eine Preisliste zeigen', 'Arbeiten in einer Galerie zeigen', 'Gutscheine verkaufen'] },
    'Sport & Coaching': { was: 'z. B. Yogakurse und Personal Training', w: ['Kurse und Termine zeigen', 'online buchen lassen', 'Pakete verkaufen', 'Tipps im Blog teilen'] },
    'Kunst, Design & Foto': { was: 'z. B. Hochzeitsfotografie', w: ['ein Portfolio zeigen', 'Werke verkaufen', 'Ausstellungen ankündigen', 'Aufträge anfragen lassen'] },
    'Handel & Shop': { was: 'z. B. Laden für Wohnaccessoires', w: ['einen Onlineshop', 'das Sortiment zeigen', 'Öffnungszeiten zeigen', 'Click & Collect anbieten'] },
    'Beratung & Dienstleistung': { was: 'z. B. Steuerberatung für Selbstständige', w: ['Leistungen erklären', 'Termine vereinbaren lassen', 'Fachartikel teilen', 'echte Kundenstimmen zeigen'] },
    'Verein & Initiative': { was: 'z. B. Sportverein mit Jugendabteilung', w: ['Termine und Neuigkeiten teilen', 'Mitglieder gewinnen', 'Spenden sammeln', 'einen internen Bereich'] },
    'Andere': { was: 'Ein Satz reicht', w: ['Termine anbieten', 'ein Portfolio zeigen', 'etwas verkaufen', 'einen Blog schreiben'] },
  };
  const IMMER = ['mich und mein Angebot vorstellen', 'mehr Anfragen bekommen', 'Inhalte selbst ändern'];
  const APP = ['Push-Mitteilungen senden', 'einen Login für Kunden', 'offline nutzbar sein'];
  const chip = (name, v, typ = 'checkbox') => `<label><input type="${typ}" name="${name}" value="${v}"><span>${v}</span></label>`;
  const branche = $('#branche'), wuensche = $('#wuensche'), was = $('#was');
  branche.innerHTML = Object.keys(BRANCHEN).map(b => chip('branche', b, 'radio')).join('');
  const gewaehlt = name => $$(`#f input[name="${name}"]:checked`).map(x => x.value);
  function wuenscheZeigen() {
    const alt = new Set(gewaehlt('w'));
    const b = gewaehlt('branche')[0], art = gewaehlt('art');
    const app = art.includes('Smartphone-App') || art.includes('Website als App');
    const liste = [...new Set([...(b ? BRANCHEN[b].w : []), ...IMMER, ...(app ? APP : []), ...(b ? [] : BRANCHEN.Andere.w), ...alt])];
    wuensche.innerHTML = liste.map(v => chip('w', v)).join('');
    wuensche.querySelectorAll('input').forEach(i => { i.checked = alt.has(i.value); });
    was.placeholder = b ? BRANCHEN[b].was : 'Ein Satz reicht';
    $('#branche-sonst-w').hidden = b !== 'Andere';
    $('#art-sonst-w').hidden = !art.includes('Sonstiges');
  }
  f.addEventListener('change', e => { if (['art', 'branche'].includes(e.target.name)) wuenscheZeigen(); });
  wuenscheZeigen();

  // Andere Stellen der Seite können eine Auswahl vormerken (z. B. „Deine App“ im iPhone)
  const vormerken = art => { const i = f.querySelector(`input[name="art"][value="${art}"]`); if (i && !i.checked) { i.checked = true; wuenscheZeigen(); } };
  $$('[data-art]').forEach(a => a.addEventListener('click', () => vormerken(a.dataset.art)));
  const start = $('#start');
  $('.deine-app')?.addEventListener('click', ev => {
    ev.preventDefault(); vormerken('Smartphone-App');
    start.scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', '#start');
    start.classList.remove('da-ziel'); setTimeout(() => start.classList.add('da-ziel'), ruhig ? 0 : 650);
    setTimeout(() => $('#name')?.focus({ preventScroll: true }), ruhig ? 0 : 900);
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

  // --- Unsichtbarer Spamschutz (kein Captcha-Dienst): verstecktes Feld + echte Bedienung ---
  let mensch = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach(t => f.addEventListener(t, () => { mensch = true; }, { passive: true, once: true }));

  f.addEventListener('submit', e => {
    e.preventDefault();
    const ok = [pruefeName(), pruefeMail(), ...[...links.children].map(z => zeilePruefen(z, true))];
    if (ok.includes(false)) {
      msg.textContent = 'Bitte prüf die markierten Felder.';
      f.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    if ($('#firma-web').value || !mensch) { msg.textContent = 'Danke!'; return; } // Bots: still ignorieren
    const v = id => $('#' + id).value.trim();
    const art = gewaehlt('art').map(a => a === 'Sonstiges' && v('art-sonst') ? 'Sonstiges: ' + v('art-sonst') : a).join(', ');
    let br = gewaehlt('branche')[0] || ''; if (br === 'Andere' && v('branche-sonst')) br = v('branche-sonst');
    const lk = [...links.querySelectorAll('input')].filter(i => i.dataset.url).map(i => `- ${linkPruefen(i.value).art}: ${i.dataset.url}`).join('\n');
    const text = `Name: ${v('name').replace(/\s+/g, ' ')}
E-Mail: ${v('mail')}
Ich möchte: ${art || '-'}
Branche: ${br || '-'}
Was ich mache: ${v('was') || '-'}
Links:
${lk || '-'}
Wünsche: ${gewaehlt('w').join(', ') || '-'}
Sonst noch: ${v('noch') || '-'}`;
    location.href = 'mailto:kontakt@dolabst.de?subject=' + encodeURIComponent('Projektanfrage: ' + v('name')) + '&body=' + encodeURIComponent(text);
    msg.textContent = 'Dein Mailprogramm öffnet sich. Falls nicht: Schreib direkt an kontakt@dolabst.de.';
  });
}
}
