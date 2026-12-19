// Copies preserved prototype routes into the build output so their URLs keep working.
// Source files stay where they are in the repository and are never modified.
// bsp-admin/ is intentionally NOT copied: it carries a client's name and branding and is
// excluded from the public build until the owner decides what to do with it.
import { cpSync, existsSync } from 'node:fs';

const preserved = ['rride'];
for (const dir of preserved) {
  if (!existsSync(dir)) throw new Error(`Missing preserved route: ${dir}/`);
  cpSync(dir, `dist/${dir}`, { recursive: true });
  console.log(`copied ${dir}/ -> dist/${dir}/`);
}
