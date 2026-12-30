import { useEffect } from 'react';

/** The page under the game can be neither scrolled nor reached until the game lets go. */
export function usePageLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const page = document.getElementById('root');
    page?.setAttribute('inert', '');
    document.documentElement.classList.add('is-game-open');
    return () => {
      page?.removeAttribute('inert');
      document.documentElement.classList.remove('is-game-open');
    };
  }, [locked]);
}
