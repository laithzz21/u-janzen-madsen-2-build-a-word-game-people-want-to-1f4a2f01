// Nestword hand-in program (Node 22+, standard library only).
//
// The game itself is the static site in game/ beside this file: open
// game/index.html through any static server and it plays offline, with no
// install and no network request. This program's only job is to hand that
// site in: it copies game/ and screenshots/ into the output directory
// (/output in the grader, $MAKEFUN_OUTPUT_DIR anywhere else) and writes
// dossier.json there with the vendored make.fun library, so the dossier is
// exactly the one the gate rebuilds and compares byte for byte.
//
// Local check:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps for this competition: they shape the dossier text and make
// buildDossier refuse anything the scorer would refuse anyway (too many or
// too large screenshots, an oversized game/ tree or an over-long path).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyIntoOutput(name: string): void {
  const from = join(repoRoot, name);
  if (!existsSync(from)) {
    throw new Error(`main.ts: ${name}/ is missing beside main.ts, so there is nothing to hand in`);
  }
  cpSync(from, join(outputDir, name), { recursive: true });
}

// Fail here, with a sentence a person can act on, rather than inside the
// dossier library: the gate wants game/index.html and 3 or 4 screenshots.
function checkEntryShape(): void {
  if (!existsSync(join(repoRoot, 'game', 'index.html'))) {
    throw new Error('main.ts: game/index.html is missing; the game must open from that page');
  }
  const shots = existsSync(join(repoRoot, 'screenshots'))
    ? readdirSync(join(repoRoot, 'screenshots')).filter((name) => !name.startsWith('.'))
    : [];
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(
      `main.ts: screenshots/ holds ${shots.length} image(s); the gate wants 3 or 4 ` +
      '(the first by name is the cover)',
    );
  }
}

checkEntryShape();
mkdirSync(outputDir, { recursive: true });
copyIntoOutput('game');
copyIntoOutput('screenshots');

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  // Buffer.byteLength, not dossier.length: the dossier carries the ⊂ chain
  // glyph and other multi-byte characters from the game source.
  const dossierBytes = Buffer.byteLength(dossier, 'utf8');
  console.log(`Nestword handed in: game/, screenshots/ and dossier.json (${dossierBytes} bytes) in ${outputDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
