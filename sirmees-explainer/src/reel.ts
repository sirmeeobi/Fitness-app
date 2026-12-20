/** 17-second Reel sample: hook → one move → CTA. Reuses the explainer scenes. */
import type {CaptionLine} from './script';

export const REEL_SCENES = [
  {id: 'hook', start: 0, end: 4},
  {id: 'chinNod', start: 4, end: 12},
  {id: 'cta', start: 12, end: 17},
] as const;
export const REEL_SECONDS = 17;

export const REEL_CAPTIONS: CaptionLine[] = [
  {scene: 'hook', start: 0.2, end: 4.0, source: 'brief', burn: true,
    text: "Your neck hurts because it's doing a job your shoulder blades should share."},
  {scene: 'chinNod', start: 4.5, end: 9.0, source: 'brief', burn: true,
    text: 'Glide your head straight back, long through the back of the neck.'},
  {scene: 'chinNod', start: 9.2, end: 11.6, source: 'brief', burn: true, text: "Don't tilt your chin down."},
  {scene: 'cta', start: 12.4, end: 14.6, source: 'drafted', burn: false, text: 'Save this for your next desk break.'},
  {scene: 'cta', start: 14.8, end: 17.0, source: 'drafted', burn: false, text: 'Comment BACK for the free back-pain audit.'},
];
