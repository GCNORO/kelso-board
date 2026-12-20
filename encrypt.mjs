// Usage: KELSO_KEY=... node encrypt.mjs data.json > data.enc
import { webcrypto as c } from 'node:crypto'; import { readFileSync } from 'node:fs';
const k = process.env.KELSO_KEY; if (!k) { console.error('KELSO_KEY missing'); process.exit(1); }
const pt = readFileSync(process.argv[2]); JSON.parse(pt);
const s = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12)), n = 200000;
const base = await c.subtle.importKey('raw', new TextEncoder().encode(k), 'PBKDF2', false, ['deriveKey']);
const key = await c.subtle.deriveKey({ name: 'PBKDF2', salt: s, iterations: n, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = new Uint8Array(await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, pt));
const b = u => Buffer.from(u).toString('base64');
process.stdout.write(JSON.stringify({ s: b(s), iv: b(iv), n, c: b(ct) }));
