import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const source = fileURLToPath(new URL('.', import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
if (!existsSync(join(source, 'app'))) throw new Error('Cannot build HomeLedger: app/ is missing.');
mkdirSync(destination, { recursive: true });
for (const name of ['app', 'screenshots']) {
  cpSync(join(source, name), join(destination, name), { recursive: true });
}
const dossierPath = join(destination, 'dossier.json');
writeFileSync(dossierPath, buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
}));
let dossier: Buffer;
try {
  dossier = readFileSync(dossierPath);
} catch {
  throw new Error(`Cannot read the written dossier at ${dossierPath}.`);
}
if (dossier.length === 0) throw new Error(`The written dossier at ${dossierPath} is empty.`);
console.log(`Wrote ${dossierPath}`);
