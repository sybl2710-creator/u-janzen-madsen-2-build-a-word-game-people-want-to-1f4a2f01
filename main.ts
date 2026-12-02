import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import { buildDossier } from './vendor/makefun-game.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
    try {
        const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(__dirname, 'output');
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        const gameSrc = join(__dirname, 'game');
        const gameDest = join(outputDir, 'game');
        if (fs.existsSync(gameSrc)) {
            fs.cpSync(gameSrc, gameDest, { recursive: true });
        }

        const shotsSrc = join(__dirname, 'screenshots');
        const shotsDest = join(outputDir, 'screenshots');
        if (fs.existsSync(shotsSrc)) {
            fs.cpSync(shotsSrc, shotsDest, { recursive: true });
        }

        const dossierBytes = buildDossier(outputDir, {
            text_max_bytes: 163840,
            screenshots: {
                max: 4,
                max_bytes: 262144
            },
            game_max_files: 993,
            game_max_bytes: 50331648,
            game_path_max_bytes: 1000
        });

        fs.writeFileSync(
            join(outputDir, 'dossier.json'),
            dossierBytes
        );

        console.log('Successfully generated dossier and copied assets to', outputDir);
    } catch (err) {
        console.error('Error in main.ts:', err);
        process.exitCode = 1;
    }
}

main();
