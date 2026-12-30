import type { KeyboardEvent } from 'react';

/** Escape leaves; Tab goes round the dialog's own buttons, as the page under it is out of reach. */
export function useDialogKeys(onEscape: () => void) {
  return (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      onEscape();
      return;
    }
    if (event.key !== 'Tab') return;
    const stops = [...event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled)')];
    const first = stops[0];
    const last = stops.at(-1);
    const from = document.activeElement;
    const atEdge = event.shiftKey ? from === first || from === event.currentTarget : from === last;
    if (!atEdge && first) return;
    event.preventDefault();
    (event.shiftKey ? last : first)?.focus();
  };
}
