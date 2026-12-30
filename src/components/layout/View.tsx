import { useEffect, useRef, type ReactNode } from 'react';
import { useBooted } from '@/app/boot';
import type { ViewId } from '@/app/routes';
import { cx } from '@/lib/cx';
import { isPrerender } from '@/lib/env';

interface ViewProps {
  id: ViewId;
  active: boolean;
  /** Changes on every visit, so the entrance plays again. */
  visit: number;
  /** Opened in place: ready at once, with no transitions for its first frames. */
  instant?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * One page of the site. It is marked ready (which starts its entrance animations) two frames after it is shown,
 * once the loader has gone.
 */
export function View({ id, active, visit, instant = false, className, children }: ViewProps) {
  const ref = useRef<HTMLElement>(null);
  const booted = useBooted();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-ready');
    if (!active || (!booted && !instant)) return;

    let inner = 0;
    if (instant) el.classList.add('is-instant', 'is-ready');
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => {
        if (instant) el.classList.remove('is-instant');
        else el.classList.add('is-ready');
      });
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [active, booted, visit, instant]);

  return (
    <main
      ref={ref}
      className={cx('view', isPrerender && 'is-ready', className)}
      id={`v-${id}`}
      hidden={!active}
    >
      {children}
    </main>
  );
}
