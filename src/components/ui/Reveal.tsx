import { useRef, type ReactNode } from 'react';
import { useBooted } from '@/app/boot';
import { useOnceInView } from '@/hooks/useOnceInView';
import { cx } from '@/lib/cx';
import { isPrerender } from '@/lib/env';
import './Reveal.scss';

const IN_VIEW = { rootMargin: '0px 0px -8% 0px' };

interface RevealProps {
  children: ReactNode;
  id?: string;
  className?: string;
  as?: 'div' | 'p' | 'h2';
}

/** Fades and rises into place the first time it scrolls into view, once the loader is gone. */
export function Reveal({ children, id, className, as: Tag = 'div' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const booted = useBooted();
  const seen = useOnceInView(ref, IN_VIEW);
  const visible = isPrerender || (booted && seen);
  return (
    <Tag ref={ref} id={id} className={cx('reveal', visible && 'is-visible', className)}>
      {children}
    </Tag>
  );
}
