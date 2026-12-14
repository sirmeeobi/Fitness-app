// Renders a still at the start (+ a "mid" frame) of every scene for QA.
//   node scripts/stills.mjs [outDir]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {SCENES, FPS} from '../src/timing.ts';
import {browserExecutable} from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.resolve(process.argv[2] ?? path.join(root, 'out/previews'));
fs.mkdirSync(outDir, {recursive: true});
const extra = (process.argv[3] ?? '').split(',').filter(Boolean).map(Number); // extra seconds

const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts')});
const comp = await selectComposition({serveUrl, id: 'Explainer', browserExecutable: browserExecutable()});
const jobs = [];
SCENES.forEach((s, i) => {
  jobs.push([`scene${i}_${s.id}_start`, s.start + 0.6]); // +0.6s: past the 0.4s fade so the scene is fully visible
  jobs.push([`scene${i}_${s.id}_mid`, (s.start + s.end) / 2 + 0.3]);
});
extra.forEach((sec) => jobs.push([`t${String(sec).replace('.', '_')}`, sec]));
for (const [name, sec] of jobs) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(sec * FPS));
  await renderStill({composition: comp, serveUrl, frame, output: path.join(outDir, `${name}.png`), browserExecutable: browserExecutable()});
  console.log('still', name, 'frame', frame);
}
