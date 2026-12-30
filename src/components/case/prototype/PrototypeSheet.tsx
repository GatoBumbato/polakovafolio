import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Project, Prototype } from '@/content/types';
import { fileUrl } from '@/lib/address';
import { CloseButton } from './CloseButton';
import { PrototypeViews } from './PrototypeViews';
import './PrototypeSheet.scss';

interface PrototypeSheetProps {
  project: Project;
  prototype: Prototype;
  /** history.length right after the sheet pushed its history entry. */
  historyLength: number;
  /** `quiet`: the page is changing, so focus does not go back to the button that opened the sheet. */
  onClose: (quiet: boolean) => void;
}

/**
 * On a phone the prototype opens over the whole screen, under the portfolio's own bar. Back closes it when nothing
 * was opened inside it; the close button always does.
 */
export function PrototypeSheet({ project, prototype, historyLength, onClose }: PrototypeSheetProps) {
  const views = prototype.views ?? [['', '']];
  const [view, setView] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('is-sheet-open');
    closeRef.current?.focus();
    const onBack = () => onClose(false);
    const onPageChange = () => onClose(true);
    addEventListener('popstate', onBack);
    addEventListener('hashchange', onPageChange);
    return () => {
      root.classList.remove('is-sheet-open');
      removeEventListener('popstate', onBack);
      removeEventListener('hashchange', onPageChange);
    };
  }, [onClose]);

  const close = () => {
    // Take back the history entry the sheet added, if nothing inside the prototype has added one since.
    if (history.length === historyLength && (history.state as { sheet?: boolean } | null)?.sheet)
      history.back();
    else onClose(false);
  };

  return createPortal(
    <div
      className="prototype-sheet"
      // The bar takes the colour of the prototype's own ground, so the two read as one screen.
      style={prototype.ground ? { backgroundColor: prototype.ground } : undefined}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title}: live prototype`}
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <div className="prototype-sheet__bar">
        {views.length > 1 ? (
          <PrototypeViews views={views} current={view} onChange={setView} />
        ) : (
          <span className="prototype-bar__title">Live prototype</span>
        )}
        <CloseButton ref={closeRef} onClick={close} />
      </div>
      <iframe
        className="prototype-sheet__frame"
        title={`${project.title}: live prototype`}
        src={fileUrl(prototype.src) + (views[view]?.[1] ?? '')}
        referrerPolicy="no-referrer"
      />
    </div>,
    document.body,
  );
}
