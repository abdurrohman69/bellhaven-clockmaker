// The Clockmaker of Bellhaven — hand-in program.
//
// This file runs on Node 22 with the standard library only. It takes the
// finished game (game/) and its screenshots (screenshots/) from beside this
// file, copies them into the hand-in directory, and writes dossier.json
// there with the vendored make.fun library. The grader runs it twice and
// both runs must produce identical bytes.
//
// Run it locally with:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside a local run, MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const handInDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own limits for this competition, mirrored here so a local run
// fails the same way the grader would instead of writing a bad hand-in.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function countTree(dir: string): { entries: number; bytes: number } {
  let entries = 0;
  let bytes = 0;
  const walk = (d: string): void => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      const st = statSync(p);
      entries += 1;
      if (st.isDirectory()) walk(p);
      else bytes += st.size;
    }
  };
  walk(dir);
  return { entries, bytes };
}

function preflight(): string[] {
  const problems: string[] = [];
  const gameDir = join(repoRoot, 'game');
  if (!existsSync(join(gameDir, 'index.html'))) {
    problems.push('game/index.html is missing');
  }
  const shotsDir = join(repoRoot, 'screenshots');
  if (!existsSync(shotsDir)) {
    problems.push('screenshots/ is missing');
  } else {
    const shots = readdirSync(shotsDir)
      .filter((n) => !n.startsWith('.'))
      .sort();
    if (shots.length < 3 || shots.length > 4) {
      problems.push(`screenshots/ holds ${shots.length} images, need 3 or 4`);
    }
    for (const name of shots) {
      const size = statSync(join(shotsDir, name)).size;
      if (size > 262144) problems.push(`screenshots/${name} is ${size} bytes, over the 256 KiB cap`);
    }
  }
  const tree = countTree(gameDir);
  if (tree.entries > 993) problems.push(`game/ holds ${tree.entries} entries, over the 993 cap`);
  if (tree.bytes > 50331648) problems.push(`game/ is ${tree.bytes} bytes, over the 48 MiB cap`);
  return problems;
}

const earlyProblems = preflight();
if (earlyProblems.length > 0) {
  for (const p of earlyProblems) console.error(`main.ts: ${p}`);
  process.exitCode = 1;
} else {
  mkdirSync(handInDir, { recursive: true });
  cpSync(join(repoRoot, 'game'), join(handInDir, 'game'), { recursive: true });
  mkdirSync(join(handInDir, 'screenshots'), { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    cpSync(join(repoRoot, 'screenshots'), join(handInDir, 'screenshots'), { recursive: true });
  }

  try {
    writeFileSync(join(handInDir, 'dossier.json'), buildDossier(handInDir, caps));
    console.log(`main.ts: wrote ${handInDir}/dossier.json`);
  } catch (err) {
    if (err instanceof DossierError) {
      // buildDossier stops at the first thing it refuses; its message names
      // the file and the cap, which is what a local run needs to fix.
      console.error(`main.ts: no dossier.json written: ${err.message}`);
      process.exitCode = 1;
    } else {
      throw err;
    }
  }
}
