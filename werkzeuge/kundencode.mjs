// Neuen Kundencode erzeugen: Name (Firma oder Person) + 6 zufällige Zeichen.
// Aufruf:  node werkzeuge/kundencode.mjs "Atelier Mira"   →   atelier-mira-k7p2xq
// Die Adresse für den Kunden ist dann dolabst.de/kunde/<code>/
import { randomInt } from 'node:crypto';

const name = process.argv.slice(2).join(' ').trim();
if (!name) { console.log('Bitte einen Namen angeben, z. B.: node werkzeuge/kundencode.mjs "Atelier Mira"'); process.exit(1); }

const teil = name.toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/&/g, ' und ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  .slice(0, 40).replace(/-+$/, '');
// Ohne leicht verwechselbare Zeichen (0/o, 1/l/i)
const ZEICHEN = 'abcdefghjkmnpqrstuvwxyz23456789';
const zufall = Array.from({ length: 6 }, () => ZEICHEN[randomInt(ZEICHEN.length)]).join('');
const code = `${teil || 'kunde'}-${zufall}`;
console.log(code);
console.log(`→ https://dolabst.de/kunde/${code}/`);
