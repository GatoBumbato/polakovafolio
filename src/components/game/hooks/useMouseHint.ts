import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/lib/env';

/** The mouse gives itself away when it has not been found for this long, and again at this pace. */
const HINT_EVERY = 9000;
const HINT_LENGTH = 1300;

export function useMouseHint(searching: boolean, hidingPlace: number) {
  const [hinting, setHinting] = useState(false);
  useEffect(() => {
    if (!searching || prefersReducedMotion) return;
    let rest = 0;
    const hint = setInterval(() => {
      setHinting(true);
      rest = window.setTimeout(() => setHinting(false), HINT_LENGTH);
    }, HINT_EVERY);
    return () => {
      clearInterval(hint);
      clearTimeout(rest);
    };
  }, [searching, hidingPlace]);
  const stopHint = () => setHinting(false);
  return { hinting, stopHint };
}
