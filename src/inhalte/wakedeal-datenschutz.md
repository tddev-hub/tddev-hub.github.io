# Datenschutzerklärung für die App WakeDeal

Stand: 22. Dezember 2026 · [English version](/wakedeal/privacy/)

## 1. Verantwortlicher

DoLabst – Inhaber und Anschrift: siehe [Impressum](/impressum/)
E-Mail: wakedeal@dolabst.de

Einen Datenschutzbeauftragten haben wir nicht; dazu sind wir nicht verpflichtet.

## 2. Kurz zusammengefasst

- WakeDeal funktioniert **ohne Konto**, solange du kein Geld einsetzt („Ehrenwort“). Deine Wecker, dein Verlauf und deine Beweise bleiben dann auf deinem Handy.
- Erst wenn du Geld einsetzt, brauchst du ein Konto. Dann speichern wir auf unserem Server nur, was für den Einsatz und die Abrechnung nötig ist.
- **Fotos und Kamerabilder werden nie gespeichert oder hochgeladen.** Die Erkennung läuft auf deinem Handy.
- Keine Werbung und kein Tracking. Wir selbst werten dein Verhalten in der App nicht aus. Zwei eingebaute Bausteine (Google ML Kit und Stripe) senden technische Daten an ihre Anbieter, siehe Abschnitte 3 und 5.

## 3. Daten auf deinem Handy

Diese Daten speichert die App nur auf deinem Handy. Wir haben darauf keinen Zugriff:

- Wecker-Einstellungen (Uhrzeit, Beweisart, Einsatzhöhe, Schrittzahl) und der gerade gestellte Wecker
- Abend-Erinnerung (Uhrzeit, an/aus)
- Verlauf und Serie, auch die beiden geschenkten Tage zum Start
- der hinterlegte Barcode (nur die Zeichenfolge, kein Bild) und das Symbol, das du dafür gewählt hast
- die Gegenstände, die du ausgeschlossen hast
- der Stand für das Widget auf dem iPhone (Weckzeit, Einsatz, Serie)
- wenn du angemeldet bist: deine Anmeldung und Meldungen, die ohne Internet noch nicht an unseren Server gesendet wurden

Mit dem Löschen der App werden diese Daten vom Handy entfernt. Sicherst du dein Handy, z. B. mit iCloud oder Google, können sie Teil deiner Sicherung sein. Darauf haben wir keinen Zugriff.

### Erlaubnisse auf dem Handy

| Erlaubnis | Wofür | Was passiert mit den Daten |
|---|---|---|
| Kamera | Foto-Beweis (Gegenstand erkennen) und Barcode scannen | Bilder werden nur live ausgewertet, nicht gespeichert, nicht gesendet |
| Bewegung & Fitness / Körperliche Aktivität | Schritte-Beweis | Schritte werden nur während des Beweises gezählt, nicht gespeichert, nicht gesendet |
| Mitteilungen | Abend-Erinnerung | lokal auf dem Handy geplant, ohne Server |
| Wecker (iPhone: AlarmKit) | den Wecker stellen | bleibt auf dem Handy |

Du kannst jede Erlaubnis in den Einstellungen deines Handys widerrufen. Die betroffene Funktion steht dann nicht mehr zur Verfügung.

### Bilderkennung (Google ML Kit)

Für den Foto-Beweis nutzt die App den Baustein **ML Kit** von Google, auf Android auch zum Scannen des Barcodes. Auf dem iPhone liest eine Funktion von Apple den Barcode direkt auf dem Gerät. Das Erkennungsmodell für den Foto-Beweis ist in der App enthalten. Die Erkennung läuft vollständig auf deinem Handy; Kamerabilder und Ergebnisse der Erkennung werden nicht an uns gesendet, Kamerabilder auch nicht an Google.

ML Kit sendet aber technische Daten zur Diagnose und Nutzungsauswertung an Google. Das gilt auch, wenn du kein Konto hast. Nach Angaben von Google sind das:

- Angaben zum Gerät (z. B. Hersteller, Modell, Version des Betriebssystems)
- Angaben zur App (Kennung und Version)
- eine Kennung der Installation, die nicht dazu gedacht ist, dich oder dein Gerät eindeutig zu erkennen
- Leistungswerte, Einstellungen und Name des Erkennungsmodells, Art des Vorgangs und Fehlercodes

Anbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Dabei können Daten auch in den USA verarbeitet werden, auf Grundlage des EU-US Data Privacy Framework.

**Rechtsgrundlagen:** Der Foto-Beweis ist voreingestellt; bevor du einen Wecker bestätigst, siehst du die Beweisart und kannst sie wechseln. Mit dem Bestätigen entscheidest du dich für diese Funktion. Soweit die App für die Erkennung auf dein Handy zugreift, ist das dafür unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Die technischen Daten verarbeiten wir auf Grundlage unseres berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO): Wir möchten eine zuverlässige Erkennung anbieten, bei der deine Bilder auf dem Handy bleiben. ML Kit ist dafür ein fester Bestandteil der App; der Versand der technischen Daten lässt sich darin nicht einzeln abschalten. Wir selbst erhalten diese Daten nicht und nutzen sie nicht, um dich zu erkennen oder dir Werbung zu zeigen.

**Deine Wahl:** Wählst du als Beweis die Schritte oder auf dem iPhone den Barcode, wird ML Kit für den Beweis nicht genutzt. Du kannst der Verarbeitung außerdem widersprechen (Abschnitt 9).

Mehr dazu bei Google: https://developers.google.com/ml-kit/ios-data-disclosure

## 4. Daten auf unserem Server (nur mit Konto)

| Daten | Zweck | Rechtsgrundlage | Speicherdauer |
|---|---|---|---|
| E-Mail-Adresse (bei „Mit Apple anmelden“ ggf. eine von Apple weitergeleitete Adresse), Konto-ID, Art der Anmeldung, Kennung von Apple | Konto, Anmeldung, Kontakt zu deinen Einsätzen | Art. 6 Abs. 1 lit. b DSGVO (Vertrag) | bis zur Löschung des Kontos |
| Anmeldungen: Zeitpunkt, IP-Adresse, technische Angaben zur App bzw. zum Gerät | angemeldet bleiben, Schutz vor Missbrauch | Art. 6 Abs. 1 lit. b und f DSGVO | bis zum Abmelden, spätestens bis zur Löschung des Kontos |
| Einsätze: Datum, Weckzeit (auch die zuerst bestätigte), Betrag, Beweisart, Ergebnis (geschafft, verschlafen, storniert, gelöscht), Zeitpunkte von Bestätigung, Beweis und Ergebnis, Zahlungsstatus | Durchführung und Abrechnung des Einsatzes | Art. 6 Abs. 1 lit. b DSGVO | bis zur Löschung des Kontos; Zahlungsbelege siehe Abschnitt 8 |
| Einsprüche: dein Grund, Zeitpunkt, Entscheidung | Bearbeitung deines Einspruchs | Art. 6 Abs. 1 lit. b DSGVO | bis zur Löschung des Kontos |
| Kundennummer und Zahlungs-Kennungen von Stripe | Zuordnung der Zahlungen | Art. 6 Abs. 1 lit. b DSGVO | bis zur Löschung des Kontos |
| Zeitpunkte deiner letzten Bezahlversuche | Schutz vor Missbrauch (höchstens 20 pro Stunde) | Art. 6 Abs. 1 lit. f DSGVO | bis zum nächsten Bezahlversuch nach Ablauf einer Stunde, spätestens bis zur Löschung des Kontos |
| Wunsch, das Konto zu löschen (Zeitpunkt), falls noch eine Abrechnung offen ist | Löschung nach der Abrechnung | Art. 6 Abs. 1 lit. b und c DSGVO | bis zur Löschung des Kontos |
| technische Protokolle (z. B. IP-Adresse, Zeitpunkt von Anfragen) | Betrieb und Sicherheit des Servers | Art. 6 Abs. 1 lit. f DSGVO | für uns einsehbar in der Regel 1 bis 7 Tage; beim Anbieter Supabase können Systemprotokolle länger bestehen |

Ohne diese Angaben können wir keinen Geldeinsatz anbieten. Du bist nicht verpflichtet, sie anzugeben; mit „Ehrenwort“ kannst du die App ohne Konto nutzen.

Was **nicht** auf den Server kommt: Einsätze mit 0 € (Ehrenwort), Fotos, Kamerabilder, Schrittdaten, Barcodes, ausgeschlossene Gegenstände, deine Abend-Erinnerung und deine Serie.

### Automatische Auswertung (Art. 22 DSGVO)

Unser Server rechnet Einsätze automatisch ab:

- **Geschafft oder vor der Weckzeit storniert bzw. gelöscht:** Der vorgemerkte Betrag wird freigegeben.
- **Verschlafen:** Du erbringst bis 30 Minuten nach der Weckzeit keinen Beweis oder gibst auf. Meldet sich die App bis 2 Stunden nach der Weckzeit nicht, wertet der Server den Einsatz ebenfalls als verschlafen. Hast du den Beweis rechtzeitig erbracht und warst nur offline, wird er nachgemeldet, solange noch nicht abgebucht ist. Ohne Einspruch wird der Betrag nach 24 Stunden abgebucht.

Diese automatische Entscheidung ist für die Erfüllung des Vertrags erforderlich (Art. 22 Abs. 2 lit. a DSGVO). Hast du verschlafen, kannst du innerhalb von 24 Stunden in der App **Einspruch** einlegen. Darüber entscheidet ein Mensch; ohne Entscheidung innerhalb von 6 Tagen gilt der Einspruch automatisch als angenommen. In jedem Fall kannst du uns an wakedeal@dolabst.de schreiben, deinen Standpunkt darlegen, die Entscheidung anfechten und von einem Menschen prüfen lassen.

## 5. Dienste, die wir einsetzen

### Supabase (Server und Konto)
Supabase Pte. Ltd., 65 Chulia Street #38-02/03, OCBC Centre, Singapur 049513. Unsere Datenbank liegt in der EU (Irland). Mit Supabase besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO). Einzelne Daten wie Systemprotokolle können auch außerhalb der EU verarbeitet werden; das geschieht auf Grundlage der EU-Standardvertragsklauseln.

### Stripe (Zahlungen)
Stripe Payments Europe, Ltd., 1 Grand Canal Street Lower, Grand Canal Dock, Dublin, D02 H210, Irland. Wenn du Geld einsetzt, wird der Betrag über Stripe auf deinem Zahlungsmittel nur **vorgemerkt**. Abgebucht wird er nur, wenn du verschlafen hast (siehe Abschnitt 4). Deine Kartendaten gibst du direkt bei Stripe bzw. über Apple Pay / Google Pay ein; **wir sehen deine vollständigen Kartendaten nie**.

Wir übermitteln an Stripe deine E-Mail-Adresse, deine Konto-ID, die Kennung und das Datum des Einsatzes und den Betrag. Stripe verarbeitet außerdem Zahlungsdaten sowie Geräte-, Verbindungs- und Nutzungsdaten des Bezahlvorgangs, um Zahlungen abzuwickeln, Betrug zu verhindern und seine Produkte zu verbessern. Für einen Teil davon (z. B. Betrugsprävention, gesetzliche Pflichten) ist Stripe selbst verantwortlich. Daten können in die USA übertragen werden, auf Grundlage des EU-US Data Privacy Framework und der EU-Standardvertragsklauseln. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO; Betrugsprävention Art. 6 Abs. 1 lit. f DSGVO. Datenschutz bei Stripe: https://stripe.com/de/privacy

### Apple Pay / Google Pay
Wenn du Apple Pay oder Google Pay nutzt, gelten zusätzlich die Datenschutzbestimmungen von Apple (https://www.apple.com/legal/privacy/) bzw. Google (https://policies.google.com/privacy). Wir erhalten von dort keine vollständigen Kartendaten.

### Mit Apple anmelden
Auf dem iPhone kannst du dich mit deinem Apple Account anmelden. Wir fragen dabei nur deine E-Mail-Adresse ab, nicht deinen Namen, und erhalten eine Kennung. Wenn du „E-Mail-Adresse verbergen“ wählst, erhalten wir nur eine von Apple weitergeleitete Adresse. Anbieter: Apple Distribution International Ltd., Hollyhill Industrial Estate, Hollyhill, Cork, Irland. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.

### E-Mail-Versand (Resend)
Meldest du dich per E-Mail an, schicken wir dir einen Code, der 10 Minuten gilt. Wenn du Geld einsetzt oder den Einsatz änderst, nach einer Abbuchung und wenn über deinen Einspruch entschieden ist, schicken wir dir eine Mail mit Betrag, Datum und Uhrzeit des Weckers sowie der Beweisart bzw. dem Ergebnis. Diese Mails gehören zur Abwicklung deines Einsatzes, enthalten keine Werbung und lassen sich deshalb nicht einzeln abbestellen. Bis zum Versand speichern wir dafür deine E-Mail-Adresse zusammen mit diesen Angaben, höchstens etwa 3 Tage, auch wenn dein Konto inzwischen gelöscht ist. Alle diese Mails verschickt der Dienst Resend (Plus Five Five, Inc., 2261 Market Street #5039, San Francisco, CA 94114, USA). Dabei werden E-Mail-Adresse und Inhalt der Nachricht verarbeitet. Legst du Einspruch ein, geht über Resend auch eine Nachricht an uns selbst mit Betrag, Weckzeit und deinem Grund. Resend bewahrt E-Mail-Daten nach eigenen Angaben 30 Tage auf. Mit Resend besteht ein Vertrag zur Auftragsverarbeitung; die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework und der EU-Standardvertragsklauseln. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.

### Wenn du uns schreibst
Schreibst du uns eine E-Mail, verarbeiten wir deine Adresse und den Inhalt, um dir zu antworten. Unser Postfach liegt bei Apple (iCloud Mail). Wir löschen die Nachrichten, wenn sie nicht mehr gebraucht werden und keine Aufbewahrungspflicht besteht. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO bei Fragen zu deinem Einsatz, sonst Art. 6 Abs. 1 lit. f DSGVO (Beantwortung deiner Anfrage).

### Hosting dieser Seiten (GitHub Pages)
Diese Webseite (dolabst.de) liegt auf GitHub Pages (GitHub B.V., Niederlande / GitHub, Inc., USA). Die App öffnet sie, wenn du dort z. B. auf „Datenschutz“ oder „AGB“ tippst. Beim Aufruf verarbeitet GitHub deine IP-Adresse und technische Daten, um die Seite auszuliefern und vor Missbrauch zu schützen. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Datenschutz bei GitHub: https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement

### App Store / Google Play
Beim Herunterladen der App verarbeiten Apple bzw. Google Daten in eigener Verantwortung. Darauf haben wir keinen Einfluss.

## 6. Kein Tracking

Wir verwenden keine Werbe- oder Tracking-Dienste, verfolgen dich nicht über andere Apps oder Webseiten und erstellen keine Profile zu Werbezwecken. Die technischen Daten, die Google ML Kit und Stripe selbst erheben, sind in den Abschnitten 3 und 5 beschrieben.

## 7. Abmelden und Konto löschen

Beides geht jederzeit in der App (Einstellungen). Läuft gerade noch ein Einsatz, wird er dabei beendet: vor der Weckzeit wird er storniert und du behältst dein Geld, ab der Weckzeit zählt er als verschlafen.

Beim Löschen werden dein Konto und alle zugehörigen Daten aus unserer Datenbank entfernt. Kurz danach löschen wir automatisch auch deinen Kundeneintrag bei Stripe; nur dafür merken wir uns bis dahin deine Stripe-Kundennummer. Ist noch ein Betrag vorgemerkt oder ein Einspruch offen, rechnen wir erst ab und löschen das Konto danach automatisch, in der Regel innerhalb von etwa einer Woche. Setzt du in dieser Zeit erneut Geld ein, bleibt das Konto bestehen.

Hast du dich mit Apple angemeldet, bestätigst du das Löschen auf dem iPhone kurz mit Apple. Damit heben wir auch die Verknüpfung zwischen deinem Apple Account und WakeDeal auf. Klappt das nicht, sagt dir die App Bescheid; du kannst die Verknüpfung dann in den iPhone-Einstellungen unter deinem Namen bei „Mit Apple anmelden“ selbst entfernen.

Nicht automatisch gelöscht werden:

- **Zahlungen bei Stripe:** Zahlungsbelege müssen wir aufbewahren (Abschnitt 8). Stripe behält dazu auch die Kundennummer und kann Daten aus eigenen gesetzlichen Pflichten länger speichern.
- **Daten auf deinem Handy:** Sie verschwinden, wenn du die App löschst.

## 8. Gesetzliche Aufbewahrung

Zahlungen, die tatsächlich abgebucht wurden, sind Geschäftsvorfälle. Die dazugehörigen Abrechnungsbelege (bei Stripe) bewahren wir nach den steuer- und handelsrechtlichen Vorschriften auf (in der Regel 8 bzw. 10 Jahre, § 147 AO, § 257 HGB), auch wenn du dein Konto löschst. Rechtsgrundlage: Art. 6 Abs. 1 lit. c DSGVO.

## 9. Deine Rechte

Du hast das Recht auf
- Auskunft über deine gespeicherten Daten (Art. 15 DSGVO),
- Berichtigung (Art. 16 DSGVO),
- Löschung (Art. 17 DSGVO),
- Einschränkung der Verarbeitung (Art. 18 DSGVO),
- Datenübertragbarkeit (Art. 20 DSGVO),
- Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO).

**Widerspruchsrecht (Art. 21 DSGVO): Du kannst aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit Verarbeitungen widersprechen, die auf berechtigten Interessen beruhen (Art. 6 Abs. 1 lit. f DSGVO).**

Schreib uns dazu einfach an wakedeal@dolabst.de.

## 10. Beschwerderecht

Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der für uns zuständigen:
Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, https://www.ldi.nrw.de

## 11. Mindestalter

Geldeinsätze sind erst ab 18 Jahren möglich. Wissentlich erheben wir keine Daten von Kindern unter 16 Jahren.

## 12. Änderungen

Wenn sich die App oder die eingesetzten Dienste ändern, passen wir diese Erklärung an. Es gilt die jeweils hier veröffentlichte Fassung.
