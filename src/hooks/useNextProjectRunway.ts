import { useEffect, useRef, type RefObject } from 'react';
import { getHeaderHeight } from '@/lib/layout';

/** The teaser has to stay pinned this long before it opens, and a page can't open another this soon after it opened. */
const DWELL = 350;
const COOL_DOWN = 900;
const OPEN_AT = 0.985;

interface Runway {
  section: RefObject<HTMLElement | null>;
  teaser: RefObject<HTMLElement | null>;
  track: RefObject<HTMLElement | null>;
  /** Called once, with how far the teaser has moved up past the end of the runway. */
  onOpen: (overshoot: number) => void;
}

const fraction = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The next project's teaser scrolls into view and pins under the header while the reader scrolls down a runway; the
 * bar fills all the way from the first sight of the teaser, and when it is full the next case opens in place. One
 * deliberate scroll opens one project, however long the flick.
 */
export function useNextProjectRunway({ section, teaser, track, onOpen }: Runway) {
  const open = useRef(onOpen);
  useEffect(() => {
    open.current = onOpen;
  });

  useEffect(() => {
    const armedAt = performance.now() + COOL_DOWN;
    let pinnedAt = 0;
    let timer = 0;
    let opened = false;

    const check = () => {
      const sectionEl = section.current;
      const teaserEl = teaser.current;
      if (!sectionEl || !teaserEl || opened) return;

      const header = getHeaderHeight();
      const length = sectionEl.offsetHeight - teaserEl.offsetHeight;
      const travelled = header - sectionEl.getBoundingClientRect().top;
      const progress = length > 0 ? fraction(travelled / length) : 0;

      // The bar counts the way up to the header too: it starts filling as soon as the teaser scrolls into view.
      const approach = innerHeight - header;
      const filled = length > 0 ? fraction((travelled + approach) / (length + approach)) : 0;
      if (track.current) track.current.style.transform = `scaleX(${filled})`;

      const now = performance.now();
      if (travelled < 0) {
        pinnedAt = 0;
        return;
      }
      pinnedAt ||= now;
      if (progress < OPEN_AT) return;

      const wait = Math.max(pinnedAt + DWELL, armedAt) - now;
      if (wait > 0) {
        clearTimeout(timer);
        timer = window.setTimeout(check, wait + 10);
        return;
      }
      opened = true;
      open.current(Math.max(0, Math.round(travelled - length)));
    };

    addEventListener('scroll', check, { passive: true });
    return () => {
      removeEventListener('scroll', check);
      clearTimeout(timer);
    };
  }, [section, teaser, track]);
}
