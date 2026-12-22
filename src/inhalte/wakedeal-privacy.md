# Privacy Policy for the WakeDeal App

Last updated: December 22, 2026 · [Deutsche Fassung](/wakedeal/datenschutz/)

## 1. Controller

DoLabst – owner and postal address: see [Legal notice](/impressum/)
Email: wakedeal@dolabst.de

We do not have a data protection officer; we are not required to appoint one.

## 2. Summary

- WakeDeal works **without an account** as long as you don't put money on it ("word of honor"). Your alarms, history and proofs then stay on your phone.
- You only need an account once you put money on an alarm. We then store on our server only what is needed for the pledge and its settlement.
- **Photos and camera images are never stored or uploaded.** Recognition runs on your phone.
- No advertising and no tracking. We do not analyze your behavior in the app ourselves. Two built-in components (Google ML Kit and Stripe) send technical data to their providers, see sections 3 and 5.

## 3. Data on your phone

The app stores this data only on your phone. We have no access to it:

- alarm settings (time, type of proof, pledge amount, number of steps) and the alarm currently set
- evening reminder (time, on/off)
- history and streak, including the two free days at the start
- the saved barcode (only the character string, no image) and the symbol you chose for it
- the objects you have excluded
- the information shown in the iPhone widget (alarm time, pledge, streak)
- if you are signed in: your sign-in and reports that could not be sent to our server yet without internet

Deleting the app removes this data from your phone. If you back up your phone, e.g. with iCloud or Google, it may be part of your backup. We have no access to that.

### Permissions on your phone

| Permission | Purpose | What happens to the data |
|---|---|---|
| Camera | Photo proof (recognizing an object) and barcode scanning | Images are only analyzed live, not stored, not sent |
| Motion & Fitness / Physical activity | Steps proof | Steps are only counted during the proof, not stored, not sent |
| Notifications | Evening reminder | scheduled locally on the phone, without a server |
| Alarms (iPhone: AlarmKit) | setting the alarm | stays on the phone |

You can revoke any permission in your phone's settings. The affected feature is then no longer available.

### Image recognition (Google ML Kit)

For the photo proof the app uses Google's **ML Kit** component, on Android also for scanning the barcode. On iPhone, an Apple function reads the barcode directly on the device. The recognition model for the photo proof is included in the app. Recognition runs entirely on your phone; camera images and recognition results are not sent to us, and camera images are not sent to Google either.

ML Kit does, however, send technical data to Google for diagnostics and usage analytics. This also applies if you have no account. According to Google, this includes:

- device information (e.g. manufacturer, model, operating system version)
- app information (identifier and version)
- an installation identifier that is not intended to uniquely identify you or your device
- performance metrics, settings and name of the recognition model, type of event and error codes

Provider: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. Data may also be processed in the USA, based on the EU-U.S. Data Privacy Framework.

**Legal bases:** The photo proof is preselected; before you confirm an alarm, you see the type of proof and can change it. By confirming, you choose this function. Where the app accesses your phone for the recognition, this is strictly necessary for it (Section 25(2) no. 2 TDDDG, the German law on access to devices). We process the technical data on the basis of our legitimate interest (Art. 6(1)(f) GDPR): we want to offer reliable recognition where your images stay on your phone. ML Kit is a fixed part of the app for this; sending the technical data cannot be switched off separately in it. We do not receive this data ourselves and do not use it to identify you or show you advertising.

**Your choice:** If you choose steps as your proof, or the barcode on iPhone, ML Kit is not used for the proof. You can also object to the processing (section 9).

More from Google: https://developers.google.com/ml-kit/ios-data-disclosure

## 4. Data on our server (only with an account)

| Data | Purpose | Legal basis | Retention |
|---|---|---|---|
| Email address (with "Sign in with Apple" possibly an address relayed by Apple), account ID, sign-in method, identifier from Apple | Account, sign-in, contact about your pledges | Art. 6(1)(b) GDPR (contract) | until the account is deleted |
| Sign-ins: time, IP address, technical information about the app or device | keeping you signed in, protection against misuse | Art. 6(1)(b) and (f) GDPR | until you sign out, at the latest until the account is deleted |
| Pledges: date, alarm time (including the one first confirmed), amount, type of proof, result (made it, overslept, cancelled, deleted), times of confirmation, proof and result, payment status | Carrying out and settling the pledge | Art. 6(1)(b) GDPR | until the account is deleted; payment records see section 8 |
| Appeals: your reason, time, decision | Handling your appeal | Art. 6(1)(b) GDPR | until the account is deleted |
| Stripe customer number and payment IDs | Matching payments | Art. 6(1)(b) GDPR | until the account is deleted |
| Times of your most recent payment attempts | Protection against misuse (at most 20 per hour) | Art. 6(1)(f) GDPR | until your next payment attempt after one hour has passed, at the latest until the account is deleted |
| Request to delete the account (time), if a settlement is still open | Deletion after settlement | Art. 6(1)(b) and (c) GDPR | until the account is deleted |
| Technical logs (e.g. IP address, time of requests) | Operating and securing the server | Art. 6(1)(f) GDPR | visible to us usually for 1 to 7 days; system logs may exist longer at our provider Supabase |

Without this data we cannot offer money pledges. You are not obliged to provide it; with "word of honor" you can use the app without an account.

What does **not** go to the server: pledges of €0 (word of honor), photos, camera images, step data, barcodes, excluded objects, your evening reminder and your streak.

### Automated decision (Art. 22 GDPR)

Our server settles pledges automatically:

- **Made it, or cancelled or deleted before the alarm time:** The reserved amount is released.
- **Overslept:** You do not deliver a proof within 30 minutes after the alarm time, or you give up. If the app does not report back within 2 hours after the alarm time, the server also rates the pledge as overslept. If you delivered the proof in time and were only offline, it is reported later, as long as the amount has not been charged yet. Without an appeal, the amount is charged after 24 hours.

This automated decision is necessary for performing the contract (Art. 22(2)(a) GDPR). If you overslept, you can file an **appeal** in the app within 24 hours. It is decided by a human; without a decision within 6 days, the appeal is accepted automatically. In every case, you can write to us at wakedeal@dolabst.de, express your point of view, contest the decision and have it reviewed by a human.

## 5. Services we use

### Supabase (server and account)
Supabase Pte. Ltd., 65 Chulia Street #38-02/03, OCBC Centre, Singapore 049513. Our database is located in the EU (Ireland). A data processing agreement (Art. 28 GDPR) is in place with Supabase. Some data, such as system logs, may also be processed outside the EU; this is based on the EU Standard Contractual Clauses.

### Stripe (payments)
Stripe Payments Europe, Ltd., 1 Grand Canal Street Lower, Grand Canal Dock, Dublin, D02 H210, Ireland. When you put money on an alarm, Stripe only **reserves** the amount on your payment method. It is charged only if you overslept (see section 4). You enter your card details directly with Stripe or via Apple Pay / Google Pay; **we never see your full card details**.

We send Stripe your email address, your account ID, the ID and date of the pledge, and the amount. Stripe also processes payment data as well as device, connection and usage data from the payment process in order to handle payments, prevent fraud and improve its products. Stripe is itself responsible for part of this (e.g. fraud prevention, legal obligations). Data may be transferred to the USA, based on the EU-U.S. Data Privacy Framework and the EU Standard Contractual Clauses. Legal basis: Art. 6(1)(b) GDPR; fraud prevention Art. 6(1)(f) GDPR. Privacy at Stripe: https://stripe.com/privacy

### Apple Pay / Google Pay
If you use Apple Pay or Google Pay, the privacy policies of Apple (https://www.apple.com/legal/privacy/) or Google (https://policies.google.com/privacy) also apply. We do not receive full card details from them.

### Sign in with Apple
On iPhone you can sign in with your Apple Account. We only ask for your email address, not your name, and receive an identifier. If you choose "Hide My Email", we only receive an address relayed by Apple. Provider: Apple Distribution International Ltd., Hollyhill Industrial Estate, Hollyhill, Cork, Ireland. Legal basis: Art. 6(1)(b) GDPR.

### Email delivery (Resend)
If you sign in by email, we send you a code that is valid for 10 minutes. When you pledge money or change the pledge, after a charge, and once your appeal has been decided, we send you an email with the amount, the date and time of the alarm, and the type of proof or the outcome. These emails are part of handling your pledge, contain no advertising and therefore cannot be turned off individually. Until they are sent, we store your email address together with these details for this purpose, for about 3 days at most, even if your account has been deleted in the meantime. All of these emails are delivered by the Resend service (Plus Five Five, Inc., 2261 Market Street #5039, San Francisco, CA 94114, USA). Email address and message content are processed. If you file an appeal, Resend also delivers a message to ourselves with the amount, alarm time and your reason. According to Resend, email data is kept for 30 days. A data processing agreement is in place with Resend; the transfer to the USA is based on the EU-U.S. Data Privacy Framework and the EU Standard Contractual Clauses. Legal basis: Art. 6(1)(b) GDPR.

### When you write to us
If you send us an email, we process your address and the content in order to reply. Our mailbox is hosted by Apple (iCloud Mail). We delete messages when they are no longer needed and no retention obligation applies. Legal basis: Art. 6(1)(b) GDPR for questions about your pledge, otherwise Art. 6(1)(f) GDPR (answering your request).

### Hosting of this website (GitHub Pages)
This website (dolabst.de) is hosted on GitHub Pages (GitHub B.V., Netherlands / GitHub, Inc., USA). The app opens it when you tap, for example, "Privacy policy" or "Terms". When you visit it, GitHub processes your IP address and technical data to deliver the page and protect it against abuse. Legal basis: Art. 6(1)(f) GDPR. Privacy at GitHub: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement

### App Store / Google Play
When you download the app, Apple or Google process data under their own responsibility. We have no influence on this.

## 6. No tracking

We do not use advertising or tracking services, do not follow you across other apps or websites, and do not create profiles for advertising purposes. The technical data that Google ML Kit and Stripe collect themselves is described in sections 3 and 5.

## 7. Signing out and deleting your account

You can do both in the app at any time (Settings). If a pledge is still running, it is ended: before the alarm time it is cancelled and you keep your money; from the alarm time on it counts as overslept.

Deleting removes your account and all associated data from our database. Shortly afterwards we also automatically delete your customer entry at Stripe; only for this purpose we keep your Stripe customer number until then. If an amount is still reserved or an appeal is open, we settle first and then delete the account automatically, usually within about a week. If you put money on an alarm again during that time, the account is kept.

If you signed in with Apple, you briefly confirm the deletion with Apple on your iPhone. This lets us also remove the link between your Apple Account and WakeDeal. If that does not work, the app tells you; you can then remove the link yourself in the iPhone settings under your name at "Sign in with Apple".

Not deleted automatically:

- **Payments at Stripe:** We have to keep payment records (section 8). Stripe also keeps the customer number for these and may store data longer because of its own legal obligations.
- **Data on your phone:** It disappears when you delete the app.

## 8. Statutory retention

Payments that were actually charged are business transactions. We keep the related billing records (at Stripe) in accordance with tax and commercial law (usually 8 or 10 years, § 147 AO, § 257 HGB), even if you delete your account. Legal basis: Art. 6(1)(c) GDPR.

## 9. Your rights

You have the right to
- access your stored data (Art. 15 GDPR),
- rectification (Art. 16 GDPR),
- erasure (Art. 17 GDPR),
- restriction of processing (Art. 18 GDPR),
- data portability (Art. 20 GDPR),
- withdraw consent with effect for the future (Art. 7(3) GDPR).

**Right to object (Art. 21 GDPR): On grounds relating to your particular situation, you can object at any time to processing based on legitimate interests (Art. 6(1)(f) GDPR).**

Just write to us at wakedeal@dolabst.de.

## 10. Right to lodge a complaint

You can lodge a complaint with a data protection supervisory authority, e.g. the one responsible for us:
State Commissioner for Data Protection and Freedom of Information North Rhine-Westphalia, https://www.ldi.nrw.de

## 11. Minimum age

Money pledges are only possible from the age of 18. We do not knowingly collect data from children under 16.

## 12. Changes

If the app or the services used change, we will update this policy. The version published here applies.
