import type { Ref } from 'react';
import { cx } from '@/lib/cx';
import { CloseButton } from './CloseButton';
import { PrototypeViews } from './PrototypeViews';
import './PrototypeBar.scss';

interface PrototypeBarProps {
  views: [string, string][];
  view: number;
  active: boolean;
  onView: (index: number) => void;
  onClose: () => void;
  onEscape: () => void;
  closeRef?: Ref<HTMLButtonElement>;
}

/** A slim bar in the gap above the picture, like a browser's: it covers nothing of the prototype. */
export function PrototypeBar({
  views,
  view,
  active,
  onView,
  onClose,
  onEscape,
  closeRef,
}: PrototypeBarProps) {
  return (
    <div
      className={cx('prototype-bar', active && 'is-active')}
      onKeyDown={(e) => e.key === 'Escape' && onEscape()}
    >
      <span className="prototype-bar__title">Live prototype</span>
      {views.length > 1 && <PrototypeViews views={views} current={view} onChange={onView} />}
      <CloseButton ref={closeRef} onClick={onClose} />
    </div>
  );
}
