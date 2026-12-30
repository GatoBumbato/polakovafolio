import { cx } from '@/lib/cx';
import './Arrow.scss';

/** The site's only arrow, the one drawn for LUSQ: up and to the right, wherever it leads. It is never read out. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={cx('arrow', className)} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M2.154 20 0 17.846l14.77-14.77H1.537V0H20v18.462h-3.077V5.23z" />
    </svg>
  );
}
