// Copies preserved prototype routes into the build output so their URLs keep working.
// Source files stay where they are in the repository and are never modified.
// bsp-admin/ is intentionally NOT copied: it carries a client's name and branding and is
// excluded from the public build until the owner decides what to do with it.
import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const preserved = ['rride'];
// Sample personal-looking addresses in the prototype's mock sign-in screen are replaced
// in the built copy only, so the public site shows neutral example addresses.
const scrub = [
  [/chinedu\.k@gmail\.com/g, 'rider@example.com'],
  [/chinedu\.k@icloud\.com/g, 'rider@example.com'],
];
for (const dir of preserved) {
  if (!existsSync(dir)) throw new Error(`Missing preserved route: ${dir}/`);
  cpSync(dir, `dist/${dir}`, { recursive: true });
  for (const f of readdirSync(`dist/${dir}`)) {
    if (!/\.(jsx?|html)$/.test(f)) continue;
    const p = join('dist', dir, f);
    let s = readFileSync(p, 'utf8');
    const before = s;
    for (const [re, to] of scrub) s = s.replace(re, to);
    if (s !== before) { writeFileSync(p, s); console.log(`scrubbed sample addresses in ${p}`); }
  }
  console.log(`copied ${dir}/ -> dist/${dir}/`);
}
