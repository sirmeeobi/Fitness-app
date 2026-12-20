/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BRAND CONFIG — swap your palette, fonts and logo here. Nothing else in the
 *  project hard-codes a colour or a font.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const BRAND = {
  name: "Sirmee's Fitness",
  /** Small corner tag text (always on screen). */
  tag: "Sirmee's Fitness",

  colors: {
    // Surfaces
    bg: '#F7F2EA', // warm cream page background
    bg2: '#EEE5D6',
    card: '#FFFFFF',
    cardWall: '#F2F5FA',
    floor: '#E6DFD2',
    // Type
    ink: '#14213D', // deep navy – headlines, caption pills
    inkSoft: '#4A5675', // body copy
    onDark: '#FFFFFF',
    // Brand
    primary: '#0E7C7B', // teal – tops, badges, "calm / working correctly"
    primaryDark: '#0A5C5B',
    primarySoft: '#D5EEEC',
    accent: '#FF6B4A', // coral – pain, CTA, emphasis
    // Working-muscle highlight
    glow: '#FF7A55',
    // Figure
    skin: '#D9A47E',
    skinShade: '#C58D67',
    hair: '#2A2438',
    top: '#0E7C7B',
    topShade: '#0B6665',
    pants: '#2B3A5E',
    pantsShade: '#222F4D',
    shoe: '#14213D',
    // Props
    chair: '#4A5878',
    chairLight: '#8E9BB8',
    wood: '#DCC6A6',
    woodDark: '#BFA382',
    laptop: '#B5BFD3',
    laptopDark: '#8D99B3',
    band: '#F4B63F', // resistance band
  },

  /** Dark kinetic-type Reel theme (ReelV2). */
  reel: {
    bg: '#0A1222',
    bg2: '#101C36',
    text: '#FFFFFF',
    textSoft: '#A9B6D3',
    teal: '#35D6C2',
    coral: '#FF6B4A',
  },

  fonts: {
    // Inter is installed on the render machine. To use a brand font, either
    // install it system-wide, or load it with @remotion/google-fonts /
    // `new FontFace(..., staticFile('fonts/YourFont.woff2'))` and put the family here.
    heading: "Inter, 'Helvetica Neue', Arial, sans-serif",
    body: "Inter, 'Helvetica Neue', Arial, sans-serif",
  },

  logo: {
    /** Put your logo in /public and set e.g. staticFile('logo.png') — a path string like 'logo.png'.
     *  null = use the built-in vector "spine S" mark + wordmark. */
    src: null as string | null,
  },

  /** Drop your recorded/TTS voiceover in /public and put its filename here, e.g. 'voiceover.mp3'. */
  voiceoverSrc: null as string | null,
};

export const C = BRAND.colors;
