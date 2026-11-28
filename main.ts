// NusaData — hand-in program (Node 22, standard library only).
// Copies app/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with the vendored make.fun library, which the scorer
// re-builds and compares byte for byte. Leave vendor/makefun-frontend.ts
// untouched. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { lstatSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-frontend.ts';
import type { DossierCaps } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: text_max_bytes shapes the dossier text; the rest
// refuse an entry the scorer would refuse (too many or too large screenshots,
// too many files or bytes under app/).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${refusalLines(out, caps, err)}`);
  process.exitCode = 1;
}

// Every reason buildDossier could refuse this entry, one line each, so a
// local run shows them all instead of only the first one buildDossier met.
function refusalLines(dir: string, caps: DossierCaps, err: Error): string {
  const lines: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const appDir = join(dir, 'app');
  try {
    const entries: string[] = [];
    const walk = (rel: string): void => {
      for (const e of readdirSync(rel === '' ? appDir : join(appDir, rel), { withFileTypes: true })) {
        const p = rel === '' ? e.name : `${rel}/${e.name}`;
        entries.push(p);
        const st = lstatSync(join(appDir, p));
        if (st.isDirectory()) walk(p);
        else if (!st.isFile()) lines.push(`dossier: app/${p} is not a plain file`);
      }
    };
    walk('');
    if (entries.length > (caps.app_max_files ?? Infinity)) {
      lines.push(`dossier cap: app/ has ${n(entries.length)} entries (max ${n(caps.app_max_files!)})`);
    }
    const total = entries.reduce((s, p) => {
      try { return s + lstatSync(join(appDir, p)).size; } catch { return s; }
    }, 0);
    if (total > (caps.app_max_bytes ?? Infinity)) {
      lines.push(`dossier cap: app/ is ${n(total)} bytes (max ${n(caps.app_max_bytes!)})`);
    }
    if (!existsSync(join(appDir, 'index.html'))) lines.push('dossier: app/index.html is missing');
  } catch {
    lines.push('dossier: app/ cannot be read');
  }
  const shotsDir = join(dir, 'screenshots');
  try {
    const shots = readdirSync(shotsDir).filter((f) => !f.startsWith('.')).sort();
    if (shots.length === 0) lines.push('dossier: screenshots/ holds no image');
    if (shots.length > (caps.screenshots?.max ?? Infinity)) {
      lines.push(`dossier cap: screenshots/ has ${shots.length} files (max ${caps.screenshots.max})`);
    }
    for (const name of shots) {
      if (lstatSync(join(shotsDir, name)).size > (caps.screenshots?.max_bytes ?? Infinity)) {
        lines.push(`dossier cap: screenshots/${name} is over ${Math.round(caps.screenshots.max_bytes / 1024)} KiB`);
      }
    }
  } catch {
    lines.push('dossier: screenshots/ cannot be read');
  }
  if (lines.length === 0) return err.message;
  return [
    `buildDossier refuses this entry (${lines.length} reason${lines.length === 1 ? '' : 's'}):`,
    ...lines.map((l) => `  ${l}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}
