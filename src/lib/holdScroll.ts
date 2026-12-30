import { hasCoarsePointer } from './env';

const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'End', 'Home', ' ']);
const WHEEL_QUIET = 140;
const MAX_HOLD = 5000;

let holding = false;

/**
 * Swallows the rest of the scroll gesture that just opened a page, so one long flick cannot carry on through the
 * next one: wheel and trackpad inertia until it goes quiet, touch momentum by taking the scroller away briefly.
 */
export function holdScroll(minimum: number) {
  if (holding) return;
  holding = true;

  const started = performance.now();
  const root = document.documentElement;
  let lastWheel = 0;
  let lastDelta = 0;
  let freshGesture = false;

  const onWheel = (e: WheelEvent) => {
    // Inertia only ever decays: a step clearly bigger than the one before is the reader scrolling again.
    const delta = Math.abs(e.deltaY);
    const now = performance.now();
    if (now - lastWheel < WHEEL_QUIET && delta > lastDelta * 1.5 + 8) freshGesture = true;
    lastWheel = now;
    lastDelta = delta;
    if (e.cancelable) e.preventDefault();
  };
  const onTouch = (e: TouchEvent) => {
    if (e.cancelable) e.preventDefault();
  };
  const onKey = (e: KeyboardEvent) => {
    if (SCROLL_KEYS.has(e.key)) e.preventDefault();
  };

  addEventListener('wheel', onWheel, { passive: false });
  addEventListener('touchmove', onTouch, { passive: false });
  addEventListener('keydown', onKey);
  if (hasCoarsePointer) root.style.overflow = 'hidden';

  const release = () => {
    const now = performance.now();
    const stillCoasting = now - lastWheel < WHEEL_QUIET && !freshGesture && now - started < MAX_HOLD;
    if (now - started < minimum || stillCoasting) {
      setTimeout(release, 40);
      return;
    }
    removeEventListener('wheel', onWheel);
    removeEventListener('touchmove', onTouch);
    removeEventListener('keydown', onKey);
    if (hasCoarsePointer) root.style.overflow = '';
    holding = false;
  };
  setTimeout(release, minimum);
}
