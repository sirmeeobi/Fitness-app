// Generates out/explainer.srt and out/voiceover-script.md from src/script.ts + src/timing.ts
//   node scripts/export-assets.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {CAPTIONS, ONSCREEN} from '../src/script.ts';
import {SCENES} from '../src/timing.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
fs.mkdirSync(out, {recursive: true});

const pad = (n, w = 2) => String(n).padStart(w, '0');
const srtTime = (s) => {
  const ms = Math.round(s * 1000);
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)},${pad(ms % 1000, 3)}`;
};
const mmss = (s) => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s) % 60)}.${Math.round((s % 1) * 10)}`;

// ── SRT ──────────────────────────────────────────────────────────────────────
const srt = CAPTIONS.map((c, i) => `${i + 1}\n${srtTime(c.start)} --> ${srtTime(c.end)}\n${c.text}\n`).join('\n');
fs.writeFileSync(path.join(out, 'explainer.srt'), srt);

// ── Voiceover script ─────────────────────────────────────────────────────────
const words = (t) => t.trim().split(/\s+/).length;
const onscreenFor = {
  hook: [`${ONSCREEN.hook.title.join(' ')} ${ONSCREEN.hook.body}`],
  evidence: [`${ONSCREEN.evidenceA.title} ${ONSCREEN.evidenceA.body}`, ONSCREEN.evidenceB.title, `Footnote: ${ONSCREEN.evidenceNote}`],
  chinNod: [`${ONSCREEN.chinNod.num}. ${ONSCREEN.chinNod.title} ${ONSCREEN.chinNod.body}`],
  neckPress: [`${ONSCREEN.neckPress.num}. ${ONSCREEN.neckPress.title} ${ONSCREEN.neckPress.body}`],
  bandPullApart: [`${ONSCREEN.bandPullApart.num}. ${ONSCREEN.bandPullApart.title} ${ONSCREEN.bandPullApart.body}`],
  scapPushUp: [`${ONSCREEN.scapPushUp.num}. ${ONSCREEN.scapPushUp.title} ${ONSCREEN.scapPushUp.body}`],
  upperTrap: [`${ONSCREEN.upperTrap.num}. ${ONSCREEN.upperTrap.title} ${ONSCREEN.upperTrap.body}`],
  close: [`${ONSCREEN.close.title} ${ONSCREEN.close.body}`, `CTA: ${ONSCREEN.close.cta}`, `Safety line: ${ONSCREEN.close.safety}`],
};

let md = `# Sirmee's Fitness — "Neck pain at your desk" explainer · Voiceover script

**Runtime:** 70 s · **Format:** 1080×1920, 30 fps · **Timecodes match the video and \`explainer.srt\` exactly.**

## Delivery notes
- Voice: warm, calm, movement-literate. A coach talking to a friend — never clinical, never salesy.
- Pace: roughly 2.5–3 words/sec. Lines flagged ⚠ below run quicker than that; trim a word or two if your TTS voice rushes.
- Leave the gaps — the animation breathes in them. Each line should *start* at its timecode and finish before its end time.
- Lines marked **[from brief]** are your exact words. Lines marked **[drafted]** were written to fit scenes where the brief gave on-screen text only — edit freely, but keep to the claim rules (no cure claims; don't say these exact moves were the studied protocols).
- Drop the finished audio in \`public/\` and set \`voiceoverSrc\` in \`src/brand.ts\`, then re-render.

---
`;
for (const s of SCENES) {
  md += `\n## ${s.label}  \`${mmss(s.start)} – ${mmss(s.end)}\`\n\n`;
  md += `**On screen:**\n${onscreenFor[s.id].map((t) => `- ${t}`).join('\n')}\n\n**Voiceover:**\n\n| Time | Line | Source |\n|---|---|---|\n`;
  for (const c of CAPTIONS.filter((c) => c.scene === s.id)) {
    const wps = words(c.text) / (c.end - c.start);
    const flag = wps > 3.2 ? ' ⚠ fast' : '';
    md += `| ${mmss(c.start)} → ${mmss(c.end)} | ${c.text}${flag} | ${c.source === 'brief' ? '[from brief]' : '[drafted]'} |\n`;
  }
}
md += `\n---\n\n## Plain text for TTS (one line per timecode)\n\n\`\`\`text\n`;
md += CAPTIONS.map((c) => `[${mmss(c.start)}] ${c.text}`).join('\n');
md += `\n\`\`\`\n\n## Full read-through (no timecodes)\n\n`;
md += CAPTIONS.map((c) => c.text).join(' ') + '\n';
fs.writeFileSync(path.join(out, 'voiceover-script.md'), md);
console.log('wrote out/explainer.srt and out/voiceover-script.md');
