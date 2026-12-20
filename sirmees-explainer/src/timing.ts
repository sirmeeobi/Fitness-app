/** Shared timing + layout constants. Pure data (no imports) so Node scripts can read it too. */
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_SECONDS = 70;
export const TOTAL_FRAMES = TOTAL_SECONDS * FPS;

export const TRANSITION_SECONDS = 0.4;
export const TRANSITION_FRAMES = Math.round(TRANSITION_SECONDS * FPS);

/** Instagram Reels safe area: keep top 250px and bottom 400px clear. */
export const SAFE = {top: 250, bottom: 400, side: 60} as const;
export const SAFE_RECT = {
  left: SAFE.side,
  right: WIDTH - SAFE.side,
  top: SAFE.top,
  bottom: HEIGHT - SAFE.bottom,
} as const;

/** Vertical layout, all inside the safe area (250 → 1520). */
export const LAYOUT = {
  tagTop: 266,
  headTop: 332,
  headH: 276,
  cardTop: 628,
  cardH: 692,
  captionTop: 1344,
  captionH: 128,
  noteTop: 1484,
  noteH: 32,
  textLeft: 84,
  textW: 912,
} as const;

export const SCENES = [
  {id: 'hook', label: 'Hook', start: 0, end: 4},
  {id: 'evidence', label: 'The evidence', start: 4, end: 14},
  {id: 'chinNod', label: 'Move 1 · Chin nod', start: 14, end: 22},
  {id: 'neckPress', label: 'Move 2 · Isometric neck press', start: 22, end: 30},
  {id: 'bandPullApart', label: 'Move 3 · Seated band pull-apart', start: 30, end: 40},
  {id: 'scapPushUp', label: 'Move 4 · Desk-edge scapular push-up', start: 40, end: 48},
  {id: 'upperTrap', label: 'Move 5 · Upper-trap side-bend stretch', start: 48, end: 58},
  {id: 'close', label: 'Close', start: 58, end: 70},
] as const;

export type SceneId = (typeof SCENES)[number]['id'];

export const sec = (s: number) => Math.round(s * FPS);
