// CORAL POST V5 — grader entry.
// Copies the committed game + screenshots into /output.
// Never deletes /output itself (it is a mount point in the grader);
// only clears the known children this entry owns.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUTPUT_DIR || '/output';
const gameDir = join(here, 'game');
const shotsDir = join(here, 'screenshots');

for (const child of ['app', 'screenshots', 'dossier.json']) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}
mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, 'app'), { recursive: true });
cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

const screenshots = readdirSync(shotsDir)
  .filter((f) => f.endsWith('.jpg'))
  .sort()
  .map((f) => ({ file: f, bytes: statSync(join(shotsDir, f)).size }));

const dossier = {
  title:
    'CORAL POST V5: Sunset to Aurora Mail Run — drop 54 mail pods on 9 coral islands, thread 18 gold rings, Ghost Pirates + aurora charge',
  entry: 'app/index.html',
  screenshots,
  controls:
    'WASD/arrows fly, SHIFT boost, E drop mail, L headlamp, C cockpit, P pause, F12 foto juri',
  features: [
    '9 named coral islands with Forge chibi NPCs (keeper, turtle, cat, owl, pirate)',
    '18 gold rings, chain x3, aurora charge, sunset-to-aurora day cycle',
    '54 mail pods, glow-zone drops, sea-skim + lighthouse refuel',
    'Squall gust + rain at Squall Rock, 3 Ghost Pirates chase',
    'Garage with 6 real upgrades bought with stamps, persistent save',
    'Composer HalfFloat samples 8 + bloom 0.15 + SMAA + OutputPass',
    'Foto Juri 2.5x supersampling download',
    'Settings Low/Med/High/Ultra change pixel ratio, shadows, bloom, clouds',
  ],
  vendored: existsSync(join(gameDir, 'vendor', 'three.module.min.js')),
};
writeFileSync(join(outDir, 'dossier.json'), JSON.stringify(dossier, null, 2));
console.log('coral-post-v5 dossier written:', screenshots.length, 'screenshots');
