/**
 * Single source of truth for words. The burned-in captions, the .srt file and the
 * voiceover script are all generated from this file.
 *
 * source: 'brief'   = line is exactly from the brief (VO or cue)
 *         'drafted' = line drafted to fit the scene (brief gave on-screen text only)
 * burn:   false     = already shown as large on-screen text in that scene, so it is
 *                     NOT burned in again (still in the .srt + voiceover script).
 */
export type CaptionLine = {
  scene: string;
  start: number; // seconds
  end: number;
  text: string;
  source: 'brief' | 'drafted';
  burn: boolean;
};

export const ONSCREEN = {
  hook: {title: ['Neck pain', 'at your desk?'], body: "Stretching isn't the whole fix."},
  evidenceA: {title: '2026 Scientific Reports review:', body: '19 trials, 2,732 desk workers.'},
  evidenceB: {
    title: 'Short, targeted desk exercise was linked to less neck and shoulder pain.',
  },
  evidenceNote: 'Mostly short-term, self-reported outcomes.',
  chinNod: {num: 1, title: 'Chin nod.', body: 'Head back over your shoulders. 10 slow reps.'},
  neckPress: {num: 2, title: "Press, don't move.", body: 'Light effort, 5 seconds each side.'},
  bandPullApart: {num: 3, title: 'Shoulder blades, not shoulders.', body: '12 reps × 2.'},
  scapPushUp: {num: 4, title: 'Push the desk away.', body: 'Arms stay straight.'},
  upperTrap: {num: 5, title: 'Let the neck lengthen.', body: '30 seconds each side.'},
  close: {
    title: '5 moves. Under 10 minutes.',
    body: 'Save this for your next desk break.',
    cta: 'Comment BACK for the free back-pain audit.',
    safety: 'Stop if you feel sharp, radiating or tingling pain.',
  },
} as const;

export const CAPTIONS: CaptionLine[] = [
  // 0 · Hook
  {scene: 'hook', start: 0.2, end: 4.0, source: 'brief', burn: true,
    text: "Your neck hurts because it's doing a job your shoulder blades should share."},

  // 1 · Evidence (on-screen text carries the words, so not burned in twice)
  {scene: 'evidence', start: 4.3, end: 7.9, source: 'drafted', burn: false,
    text: 'A 2026 Scientific Reports review: 19 trials, 2,732 desk workers.'},
  {scene: 'evidence', start: 8.0, end: 12.0, source: 'drafted', burn: false,
    text: 'Short, targeted desk exercise was linked to less neck and shoulder pain.'},
  {scene: 'evidence', start: 12.3, end: 13.9, source: 'drafted', burn: false,
    text: 'Mostly short-term, self-reported outcomes.'},

  // 2 · Chin nod
  {scene: 'chinNod', start: 14.5, end: 19.0, source: 'brief', burn: true,
    text: 'Glide your head straight back, long through the back of the neck.'},
  {scene: 'chinNod', start: 19.2, end: 21.6, source: 'brief', burn: true,
    text: "Don't tilt your chin down."},

  // 3 · Isometric neck press
  {scene: 'neckPress', start: 22.4, end: 26.6, source: 'brief', burn: true,
    text: 'Light effort, shoulders heavy and away from your ears.'},
  {scene: 'neckPress', start: 27.0, end: 28.8, source: 'brief', burn: true, text: 'Breathe.'},

  // 4 · Band pull-apart
  {scene: 'bandPullApart', start: 30.4, end: 32.0, source: 'brief', burn: true, text: 'Ribs down.'},
  {scene: 'bandPullApart', start: 32.3, end: 36.0, source: 'brief', burn: true,
    text: 'Squeeze the shoulder blades back and down.'},
  {scene: 'bandPullApart', start: 36.4, end: 38.4, source: 'brief', burn: true, text: "Don't shrug."},

  // 5 · Desk-edge scapular push-up
  {scene: 'scapPushUp', start: 40.4, end: 43.6, source: 'brief', burn: true,
    text: 'Move only at the shoulder blades.'},
  {scene: 'scapPushUp', start: 44.0, end: 46.2, source: 'brief', burn: true,
    text: 'Smooth, no bouncing.'},

  // 6 · Upper-trap side-bend
  {scene: 'upperTrap', start: 48.4, end: 50.8, source: 'brief', burn: true,
    text: 'No pulling with the hand.'},
  {scene: 'upperTrap', start: 51.2, end: 52.8, source: 'brief', burn: true, text: 'Slow breath.'},
  {scene: 'upperTrap', start: 53.2, end: 55.6, source: 'brief', burn: true,
    text: 'Stop before it feels sharp.'},

  // 7 · Close (CTA + safety line are shown as on-screen text)
  {scene: 'close', start: 58.4, end: 60.6, source: 'drafted', burn: false,
    text: 'Five moves. Under ten minutes.'},
  {scene: 'close', start: 60.8, end: 63.4, source: 'drafted', burn: false,
    text: 'Save this for your next desk break.'},
  {scene: 'close', start: 63.8, end: 67.0, source: 'drafted', burn: false,
    text: 'Comment BACK for the free back-pain audit.'},
  {scene: 'close', start: 67.4, end: 69.8, source: 'drafted', burn: false,
    text: 'Stop if you feel sharp, radiating or tingling pain.'},
];
