// Fails if any internal link, image or #anchor in dist is broken.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const pages = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
let bad = 0, n = 0;
for (const f of pages) {
  const html = readFileSync(`dist/${f}`, 'utf8');
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|tel:|sms:|mailto:|data:)/.test(raw)) continue;
    n++;
    const [path, hash] = raw.split('#');
    let file = `dist/${f}`;
    if (path) { if (!path.startsWith(base + '/')) { console.error(f, 'outside base:', raw); bad++; continue; } const p = path.slice(base.length); file = 'dist' + (p.endsWith('/') ? p + 'index.html' : p); }
    if (!existsSync(file)) { console.error(f, 'missing:', raw); bad++; } else if (hash && !readFileSync(file, 'utf8').includes(hash.startsWith('cf-') ? `data-cid="${hash.slice(3)}"` : ` id="${hash}"`)) { console.error(f, 'no anchor:', raw); bad++; }
  }
}
console.log(`${n} internal links on ${pages.length} pages, ${bad} broken`);
process.exit(bad ? 1 : 0);
