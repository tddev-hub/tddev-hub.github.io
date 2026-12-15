// Cloudflare Worker für das Anfrageformular und die Fragebögen (Kundenbereich) auf dolabst.de.
// Nimmt die Anfrage an, prüft Turnstile (Spamschutz) und die Felder, und schickt sie per Resend an kontakt@dolabst.de.
// Fragebögen kommen mit { typ: 'fragebogen', code, kunde, text } und werden als Mail weitergeleitet.
// Es wird nichts gespeichert. Einrichtung: siehe worker/ANLEITUNG.md
//
// Geheimnisse (in Cloudflare unter Settings → Variables and Secrets, Typ „Secret“):
//   TURNSTILE_SECRET  – Turnstile „Secret Key“
//   RESEND_API_KEY    – API-Schlüssel von Resend
// Variablen (wrangler.toml):
//   ABSENDER   – z. B. "DoLabst Formular <formular@dolabst.de>" (Domain muss bei Resend bestätigt sein)
//   EMPFAENGER – z. B. "kontakt@dolabst.de"
//   ERLAUBT    – Herkunft der Website, z. B. "https://dolabst.de"

const ARTEN = ['Neue Website', 'Redesign', 'Smartphone-App'];

export default {
  async fetch(req, env) {
    const herkunft = req.headers.get('Origin') || '';
    const erlaubt = (env.ERLAUBT || 'https://dolabst.de').split(',').map(s => s.trim());
    const cors = {
      'Access-Control-Allow-Origin': erlaubt.includes(herkunft) ? herkunft : erlaubt[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    };
    const antwort = (status, daten) => new Response(JSON.stringify(daten), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (req.method !== 'POST') return antwort(405, { ok: false });
    if (!erlaubt.includes(herkunft)) return antwort(403, { ok: false });
    if (Number(req.headers.get('Content-Length') || 0) > 20000) return antwort(413, { ok: false });

    let d;
    try { d = await req.json(); } catch { return antwort(400, { ok: false }); }

    // Fangfeld: Bots bekommen ein „ok“, es wird aber nichts versendet
    if (d.hp) return antwort(200, { ok: true });

    // 1. Turnstile prüfen
    const form = new FormData();
    form.append('secret', env.TURNSTILE_SECRET);
    form.append('response', String(d.token || ''));
    const ip = req.headers.get('CF-Connecting-IP'); if (ip) form.append('remoteip', ip);
    const ts = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form }).then(r => r.json()).catch(() => ({}));
    if (!ts.success) return antwort(400, { ok: false, grund: 'spamschutz' });

    const text = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max);
    const senden = (betreff, inhalt, antwortAn) => fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.ABSENDER, to: [env.EMPFAENGER || 'kontakt@dolabst.de'], ...(antwortAn ? { reply_to: antwortAn } : {}), subject: betreff, text: inhalt }),
    });

    // Fragebogen aus dem Kundenbereich (src/skripte/fragebogen.js): fertiger Text, nur weiterleiten
    if (d.typ === 'fragebogen') {
      const code = text(d.code, 64), kunde = text(d.kunde, 120).replace(/\s+/g, ' '), inhalt = text(d.text, 15000);
      if (!/^[a-z0-9][a-z0-9-]{2,60}$/.test(code) || !inhalt) return antwort(400, { ok: false });
      const r = await senden(`Fragebogen: ${kunde || code} (${code})`, inhalt);
      return r.ok ? antwort(200, { ok: true }) : antwort(502, { ok: false, grund: 'versand' });
    }

    // 2. Felder prüfen (dieselben Regeln wie im Browser, nur knapper)
    const name = text(d.name, 80).replace(/\s+/g, ' ');
    const mail = text(d.mail, 254);
    if (!/^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u.test(name) || name.replace(/[^\p{L}]/gu, '').length < 2) return antwort(400, { ok: false, grund: 'name' });
    if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@([A-Za-z0-9äöü](?:[A-Za-z0-9äöü-]{0,61}[A-Za-z0-9äöü])?\.)+[A-Za-z]{2,24}$/i.test(mail) || mail.includes('..')) return antwort(400, { ok: false, grund: 'mail' });
    const art = (Array.isArray(d.art) ? d.art : []).filter(a => ARTEN.includes(a));
    const liste = (v, n, max) => (Array.isArray(v) ? v : []).slice(0, n).map(x => text(x, max)).filter(Boolean);
    const links = (Array.isArray(d.links) ? d.links : []).slice(0, 5)
      .map(l => [text(l?.[0], 30), text(l?.[1], 300)])
      .filter(([, u]) => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes('.'); } catch { return false; } });
    const a = {
      name, mail, art, links,
      branche: text(d.branche, 80), was: text(d.was, 200),
      wuensche: liste(d.wuensche, 12, 60), noch: text(d.noch, 2000),
    };

    // 3. Mail an DoLabst senden (Antwort geht direkt an die anfragende Person)
    const r = await senden(`Projektanfrage: ${name}${art.length ? ' (' + art.join(', ') + ')' : ''}`, mailText(a), mail);
    if (!r.ok) return antwort(502, { ok: false, grund: 'versand' });
    return antwort(200, { ok: true });
  },
};

// Gleicher Aufbau wie im Browser (src/skripte/startseite.js): oben lesbar, unten als Vorlage für den Fragebogen (Schritt 2)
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
