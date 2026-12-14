// Safe-area + caption-overflow audit.
// Renders low-res stills across the timeline in `audit` mode (see src/components/Audit.tsx).
// Any text outside the Reels safe area (top 250 / bottom 400 px) or overflowing its box fails with a message.
//   node scripts/audit.mjs [everyNFrames=10]
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {browserExecutable} from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const step = Number(process.argv[2] ?? 10);
const compId = process.argv[3] ?? 'Explainer';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-'));
const be = browserExecutable();
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts')});
const inputProps = {audit: true};
const browser = await openBrowser('chrome', {browserExecutable: be});
const comp = await selectComposition({serveUrl, id: compId, inputProps, puppeteerInstance: browser});
const failures = [];
let n = 0;
for (let frame = 0; frame < comp.durationInFrames; frame += step) {
  try {
    await renderStill({composition: comp, serveUrl, frame, inputProps, scale: 0.25, output: path.join(tmp, 'a.jpg'), imageFormat: 'jpeg', puppeteerInstance: browser});
    n++;
  } catch (e) {
    const m = String(e?.message ?? e);
    failures.push(`frame ${frame} (${(frame / comp.fps).toFixed(2)}s): ${m.slice(m.indexOf('AUDIT FAIL'), m.indexOf('AUDIT FAIL') + 420)}`);
  }
}
await browser.close({silent: true});
fs.rmSync(tmp, {recursive: true, force: true});
console.log(`audited ${n + failures.length} frames (every ${step}); ${failures.length} failing`);
failures.forEach((f) => console.log('  ✗', f));
process.exit(failures.length ? 1 : 0);
