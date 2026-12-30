import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/env';
import { onceInView } from '@/lib/observe';

const STEPS = 14;
const STEP_MS = 40;
const FULLY_IN_VIEW = { threshold: 1 };

interface ScrambleTextProps {
  children: string;
  as?: 'p' | 'span' | 'dt' | 'h2' | 'h3';
  className?: string;
  /** Already settled: a label carried over from the teaser of this page. */
  settled?: boolean;
}

/** A label whose letters shuffle when it comes fully into view, then settle from left to right. */
export function ScrambleText({
  children: text,
  as: Tag = 'p',
  className,
  settled = false,
}: ScrambleTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el || settled || prefersReducedMotion || text.length < 2) return;
    const pool = text.replace(/\s/g, '').split('');
    let timer = 0;
    const scramble = (step: number) => {
      const fixed = Math.floor((text.length * step) / STEPS);
      setShown(
        [...text]
          .map((ch, i) => (i < fixed || ch === ' ' ? ch : pool[Math.floor(Math.random() * pool.length)]))
          .join(''),
      );
      if (step < STEPS) timer = window.setTimeout(() => scramble(step + 1), STEP_MS);
      else {
        setShown(text);
        delete el.dataset.scrambling;
      }
    };
    const stop = onceInView(el, FULLY_IN_VIEW, () => {
      el.dataset.scrambling = '';
      scramble(0);
    });
    return () => {
      stop();
      clearTimeout(timer);
    };
  }, [text, settled]);

  return (
    <Tag ref={ref} className={className} data-scr="">
      {shown}
    </Tag>
  );
}
