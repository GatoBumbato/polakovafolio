import { useLayoutEffect, useState, type RefObject } from 'react';

export interface Size {
  width: number;
  height: number;
}

const NOTHING: Size = { width: 0, height: 0 };

/** The element's size in CSS pixels, kept up to date; measured before the first paint. */
export function useElementSize(ref: RefObject<HTMLElement | null>): Size {
  const [size, setSize] = useState(NOTHING);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const take = ({ width, height }: Size) =>
      setSize((before) => (before.width === width && before.height === height ? before : { width, height }));
    // The observer answers only after a paint; what is laid out by the size must not be seen to move.
    take({ width: element.clientWidth, height: element.clientHeight });
    const observer = new ResizeObserver(([entry]) => {
      if (entry) take(entry.contentRect);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return size;
}
