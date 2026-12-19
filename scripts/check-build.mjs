// Post-build checks: internal links resolve, images have alt text, and no obvious
// secrets or private details appear in the generated site.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';

const root = 'dist';
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(root);
const html = files.filter((f) => f.endsWith('.html'));
const problems = [];

for (const file of html) {
  const src = readFileSync(file, 'utf8');
  for (const m of src.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt(\s|=|>)/.test(m[0])) problems.push(`${file}: <img> without alt`);
  }
  for (const m of src.matchAll(/\shref="([^"]+)"/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:|#)/.test(href)) continue;
    const clean = href.split('#')[0].split('?')[0];
    if (!clean) continue;
    let target = clean.startsWith('/') ? join(root, clean) : join(dirname(file), clean);
    if (clean.endsWith('/')) target = join(target, 'index.html');
    if (!existsSync(target)) problems.push(`${file}: broken internal link ${href}`);
  }
  for (const m of src.matchAll(/href="#([^"]+)"/g)) {
    if (!src.includes(`id="${m[1]}"`)) problems.push(`${file}: missing anchor #${m[1]}`);
  }
}

const sensitive = [
  /LEXWORLD/i, /Sidiku/i, /Bountiful/i, /bountifulsupport/i, /UniVied/i, /chinedu\.k@/i, /\b10\.11\.127\.16\b/, /\b172\.25\.80\.1\b/,
  /Amrita/i, /localhost/i, /BEGIN [A-Z ]*PRIVATE KEY/, /postgres(ql)?:\/\/[^\s"']*@/i, /sk_(live|test)_/, /eyJhbGciOi/,
  /SUPABASE_SERVICE_ROLE/i, /api[_-]?key\s*[:=]\s*["'][A-Za-z0-9]{16,}/i,
];
const textExt = new Set(['.html', '.js', '.css', '.xml', '.txt', '.json', '.svg', '.jsx']);
for (const file of files) {
  if (!textExt.has(extname(file))) continue;
  const src = readFileSync(file, 'utf8');
  for (const re of sensitive) if (re.test(src)) problems.push(`${file}: matches sensitive pattern ${re}`);
}

console.log(`checked ${html.length} pages, ${files.length} files`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('no problems found');
