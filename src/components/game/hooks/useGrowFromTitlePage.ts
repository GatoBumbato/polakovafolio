import { useEffect, useState } from 'react';

/** True while the game still lies exactly over the title page it was started from. */
export function useGrowFromTitlePage(fromTitlePage: boolean) {
  const [inPlace, setInPlace] = useState(fromTitlePage);
  // Two frames where the title page was, then the game grows from there.
  useEffect(() => {
    if (!inPlace) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setInPlace(false));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [inPlace]);
  return inPlace;
}
