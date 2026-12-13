# Sirmee's Fitness — "Neck pain at your desk" explainer (Remotion)

1080×1920 · 30 fps · 70 s · flat-vector, movement-first. Brand: **Sirmee's Fitness** (B2C).

## Run it
```bash
npm install
npm run studio     # live preview
npm run render     # → out/explainer.mp4   (npx remotion render src/index.ts Explainer out/explainer.mp4)
npm run assets     # → out/explainer.srt + out/voiceover-script.md (from src/script.ts)
npm run stills     # → out/previews/*.png  (scene starts + mid-scene frames)
npm run audit      # safe-area + caption-overflow sweep (fails on any violation)
```

## Swap your brand
Everything lives at the top of **`src/brand.ts`**: colours (`BRAND.colors`), fonts (`BRAND.fonts`),
tag text, logo (`BRAND.logo.src` — drop a file in `public/`), and `BRAND.voiceoverSrc` (drop your
recorded/TTS audio in `public/` and name it here — it plays from frame 0).

## Where things are
| What | File |
|---|---|
| Brand constants | `src/brand.ts` |
| Timing, scene boundaries, safe-area + layout constants | `src/timing.ts` |
| All words: on-screen text, VO/cue lines, caption timings (drives burned-in captions, `.srt`, VO script) | `src/script.ts` |
| One component per scene | `src/scenes/Scene0Hook.tsx` … `Scene7Close.tsx` |
| Figures (side / front / 3⁄4 rear rigs, glow, band, arrows) | `src/figures/` |
| Captions, headline, card, brand tag, 0.4 s cross-fade, audit probe | `src/components/` |

## Layout (Instagram Reels safe area)
Top 250 px and bottom 400 px are kept clear. Brand tag y=266 · headline y=332–608 · illustration card y=628–1320 ·
burned-in captions y=1344–1472 · close-scene safety line y=1484–1516. `npm run audit` renders sampled frames in
audit mode and fails if any text leaves the safe rectangle (60 px side margins) or overflows its box.

## Claim rules baked in
- Only the numbers from the brief are shown: 2026, 19, 2,732 — **no count-up animation** (it would flash other numbers).
- The study visual is a dashed "linked to" arrow with the footnote *"Mostly short-term, self-reported outcomes."*
- Nothing says these exact moves were the studied protocols, that they cure pain, or that they affect absenteeism / work ability.
- Safety line is on screen through the whole close: *"Stop if you feel sharp, radiating or tingling pain."*
