# Kontaktformular einrichten (Cloudflare Turnstile + Worker + Resend)

Dauer: etwa 30 Minuten. Alles im Gratistarif. Bis Schritt 5 erledigt ist, öffnet das Formular weiter eine fertige Mail.

## 1. Resend: Absender-Adresse bestätigen
1. Konto anlegen auf resend.com.
2. **Domains → Add Domain** → `dolabst.de`, Region **EU (Ireland)** wählen.
3. Resend zeigt 3–4 DNS-Einträge (DKIM `resend._domainkey`, sowie MX und TXT für `send`). Diese bei **Strato → Domains → DNS** genau so anlegen.
   Die bestehenden iCloud-Einträge (MX, SPF für `dolabst.de`) bleiben unverändert, Resend nutzt eigene Unternamen.
4. In Resend auf **Verify** klicken (kann bis zu ein paar Stunden dauern).
5. **API Keys → Create API Key**, Berechtigung „Sending access“. Schlüssel kopieren (wird nur einmal angezeigt).

## 2. Cloudflare: Turnstile (Spamschutz)
1. Konto auf cloudflare.com anlegen (die Domain muss NICHT zu Cloudflare umziehen).
2. **Turnstile → Add widget**: Name „dolabst.de“, Hostname `dolabst.de`, Modus **Managed**.
3. Zwei Schlüssel notieren: **Site Key** (öffentlich) und **Secret Key** (geheim).

## 3. Cloudflare: Worker anlegen
1. **Workers & Pages → Create → Worker** → Name `dolabst-anfrage` → Deploy.
2. **Edit code** → den Inhalt von `worker/anfrage.js` komplett einfügen → **Deploy**.
3. **Settings → Variables and Secrets**:
   - Secret `TURNSTILE_SECRET` = Secret Key aus Schritt 2
   - Secret `RESEND_API_KEY` = API-Schlüssel aus Schritt 1
   - Text `ABSENDER` = `DoLabst Formular <formular@dolabst.de>`
   - Text `EMPFAENGER` = `kontakt@dolabst.de`
   - Text `ERLAUBT` = `https://dolabst.de`
4. Die Adresse des Workers notieren, z. B. `https://dolabst-anfrage.<dein-name>.workers.dev`.

## 4. Datenschutzerklärung ergänzen (vor dem Einschalten!)
Cloudflare Turnstile und Resend müssen in der Datenschutzerklärung stehen (Zweck: Spamschutz und Versand der Anfrage, Anbieter, Drittland USA mit Angemessenheitsbeschluss / Data Privacy Framework).
Bausteine dafür im Datenschutz-Generator auswählen, ggf. Premium. Die neue Fassung an Claude geben, dann wird sie eingebaut.
Mit beiden Anbietern den Auftragsverarbeitungsvertrag (DPA) abschließen: Cloudflare und Resend bieten ihn im Konto an.

## 5. Einschalten
Site Key und Worker-Adresse an Claude geben. Eingetragen werden sie oben im Formular-Abschnitt von `src/skripte/startseite.js`:
```js
const FORMULAR = { ziel: 'https://dolabst-anfrage.….workers.dev', turnstile: '0x4AAAA…' };
```
Danach sendet das Formular direkt, und du bekommst jede Anfrage als Mail an kontakt@dolabst.de. „Antworten“ geht direkt an die anfragende Person.

Dieselben zwei Werte zusätzlich in `src/lib/fragebogen.ts` unter `VERSAND` eintragen. Dann senden auch die Fragebögen im Kundenbereich direkt über den Worker (Betreff „Fragebogen: <Kunde> (<code>)“). Ohne Eintrag öffnen sie weiter eine fertige Mail.

## Was in der Mail steht
Oben die Angaben lesbar, unten ein Block „Vorlage für den Fragebogen (Schritt 2)“ mit `vorname`, `auftrag`, `branche`, `gefunden`, `ziele`, `links`, `domain`. Den Block beim Anlegen des Kunden unverändert in `src/lib/daten.ts` unter `fragebogen.vorlage` einfügen (Muster: `atelier-mira-hc9hvc`).
