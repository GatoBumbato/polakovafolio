import { createContext, useContext, useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/lib/env';

/**
 * The loader waits for the fonts (or 700 ms at most), then slides away; entrance animations wait for it.
 * While something else holds the page (the game lies over it), the entrances wait for that as well.
 */
const FONT_TIMEOUT = 700;
const SETTLE = 120;
const LOADER_EXIT = 650;

export type LoaderState = 'shown' | 'leaving' | 'gone';

export function useBootSequence(held = false) {
  const [loader, setLoader] = useState<LoaderState>(prefersReducedMotion ? 'gone' : 'shown');

  useEffect(() => {
    if (prefersReducedMotion) return;
    let exit = 0;
    let settle = 0;
    const fontsOrTimeout = Promise.race([
      document.fonts.ready,
      new Promise((r) => setTimeout(r, FONT_TIMEOUT)),
    ]);
    void fontsOrTimeout.then(() => {
      settle = window.setTimeout(() => {
        setLoader('leaving');
        exit = window.setTimeout(() => setLoader('gone'), LOADER_EXIT);
      }, SETTLE);
    });
    return () => {
      clearTimeout(settle);
      clearTimeout(exit);
    };
  }, []);

  return { loader, booted: loader !== 'shown' && !held };
}

export const BootContext = createContext(false);

/** False until the loader has started to leave. */
export const useBooted = () => useContext(BootContext);
