import fs from 'node:fs';
const candidates = [
  process.env.REMOTION_CHROME,
  '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
  '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',
].filter(Boolean);
export const browserExecutable = () => candidates.find((p) => fs.existsSync(p)) ?? null;
