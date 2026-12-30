import type { Ref } from 'react';
import { cx } from '@/lib/cx';
import './CloseButton.scss';

interface CloseButtonProps {
  onClick: () => void;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

/** The way out of a prototype. */
export function CloseButton({ onClick, className, ref }: CloseButtonProps) {
  return (
    <button ref={ref} type="button" className={cx('close-button', className)} onClick={onClick}>
      <span>
        Close<span className="sr-only"> the prototype</span>
      </span>
    </button>
  );
}
