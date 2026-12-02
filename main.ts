import { mkdirSync, cpSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

console.log(`Building dossier and copying game files to ${outDir}...`);

try {
  const scriptDir = fileURLToPath(new URL('.', import.meta.url));
  const gameDir = join(scriptDir, 'game');
  const screenshotsDir = join(scriptDir, 'screenshots');

  mkdirSync(outDir, { recursive: true });
  mkdirSync(join(outDir, 'game'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });

  cpSync(gameDir, join(outDir, 'game'), { recursive: true });
  if (existsSync(screenshotsDir)) {
    cpSync(screenshotsDir, join(outDir, 'screenshots'), { recursive: true });
  }

  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });

  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`Successfully wrote dossier.json to ${outDir}/dossier.json`);
} catch (err) {
  console.error('Error generating dossier:', err);
  process.exitCode = 1;
}
