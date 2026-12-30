import type { ReactNode } from 'react';
import './LineMask.scss';

interface LineMaskProps {
  children: ReactNode;
  className?: string;
}

/** A line of a heading that rises into view when its page is ready. */
export function LineMask({ children, className }: LineMaskProps) {
  return (
    <span className="line-mask">
      <span className={className}>{children}</span>
    </span>
  );
}
