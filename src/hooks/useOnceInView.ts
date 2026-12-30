import { useEffect, useState, type RefObject } from 'react';
import { onceInView } from '@/lib/observe';

/** True from the first time the element comes into view. */
export function useOnceInView(ref: RefObject<Element | null>, options: IntersectionObserverInit): boolean {
  const [seen, setSeen] = useState(false);
  const { rootMargin, threshold } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    return onceInView(el, { rootMargin, threshold }, () => setSeen(true));
  }, [ref, seen, rootMargin, threshold]);

  return seen;
}
