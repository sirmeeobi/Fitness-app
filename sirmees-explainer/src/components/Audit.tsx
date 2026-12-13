import React, {useEffect, useMemo} from 'react';
import {cancelRender, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {SAFE_RECT} from '../timing';

/**
 * Audit mode (props.audit = true): after every rendered frame, checks that
 *  - every [data-safe] element's box is inside the Reels safe area, and
 *  - every [data-fit] element's *text* is inside the safe area and does not overflow its own box.
 * Any violation fails the render with a readable message.
 */
export const Audit: React.FC = () => {
  const frame = useCurrentFrame();
  const handle = useMemo(() => delayRender('audit'), [frame]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const R = SAFE_RECT;
    const bad: string[] = [];
    const inside = (r: {left: number; right: number; top: number; bottom: number}) =>
      r.left >= R.left - 0.5 && r.right <= R.right + 0.5 && r.top >= R.top - 0.5 && r.bottom <= R.bottom + 0.5;
    const fmt = (r: DOMRect) => `[${Math.round(r.left)},${Math.round(r.top)} → ${Math.round(r.right)},${Math.round(r.bottom)}]`;
    document.querySelectorAll<HTMLElement>('[data-safe]').forEach((el) => {
      const cs = getComputedStyle(el);
      if (parseFloat(cs.opacity) === 0) return;
      // Compare un-transformed layout box so enter animations (±26px slides) don't trip the check.
      const r = el.getBoundingClientRect();
      const lay = {left: el.offsetLeft, top: el.offsetTop, right: el.offsetLeft + el.offsetWidth, bottom: el.offsetTop + el.offsetHeight};
      if (el.offsetParent && !inside(el.hasAttribute('data-fit') ? r : (lay as never))) {
        bad.push(`box outside safe area ${fmt(r)} :: ${(el.textContent || '').slice(0, 50)}`);
      }
    });
    document.querySelectorAll<HTMLElement>('[data-fit]').forEach((el) => {
      if (parseFloat(getComputedStyle(el).opacity) === 0) return;
      if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) {
        bad.push(`text overflows its box (${el.scrollWidth}x${el.scrollHeight} > ${el.clientWidth}x${el.clientHeight}) :: ${(el.textContent || '').slice(0, 50)}`);
      }
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let n: Node | null;
      while ((n = walker.nextNode())) {
        if (!n.textContent?.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        const r = range.getBoundingClientRect();
        // ignore the ±18px enter-slide: test x always, y with the slide tolerance
        if (r.left < R.left - 0.5 || r.right > R.right + 0.5 || r.top < R.top - 20 || r.bottom > R.bottom + 20) {
          bad.push(`text outside safe area ${fmt(r)} :: "${n.textContent.slice(0, 40)}"`);
        }
      }
    });
    if (bad.length) {
      cancelRender(new Error(`AUDIT FAIL @frame ${frame}: ${bad.join(' || ')}`));
    } else {
      continueRender(handle);
    }
  }, [handle, frame]);
  return null;
};
