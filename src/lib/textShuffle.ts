import { isPrerender } from './env';

/**
 * The page change: for a moment the text on screen shuffles, sixteen times a second. At each step one letter of every
 * word moves to another place in it, on top of the step before. Nothing covers the page and nothing fades.
 *
 * Kerning and ligatures are switched off while it runs and every block keeps its height, so a word is as wide in any
 * order of its letters and nothing on the page moves.
 */
const SKIP =
  'script,style,noscript,template,svg,select,textarea,[aria-live],[role="status"],[role="alert"],[data-scrambling]';
const TICK = 1000 / 16;
const CHARACTERS = /\p{Extended_Pictographic}|./gu;

interface Item {
  node: Text;
  text: string;
  last: string;
  dead?: boolean;
}

interface Run {
  items: Item[];
  styles: Map<HTMLElement, Record<string, string>>;
  roots: Element[];
  timer: number;
}

let run: Run | null = null;

function shuffleWord(word: string): string {
  const chars = word.match(CHARACTERS) ?? [];
  const [moved] = chars.splice(Math.floor(Math.random() * chars.length), 1);
  chars.splice(Math.floor(Math.random() * chars.length), 0, moved ?? '');
  return chars.join('');
}

const isInline = (el: Element) => /^(inline|contents)$/.test(getComputedStyle(el).display);

export function stopShuffle() {
  if (!run) return;
  clearInterval(run.timer);
  // Text goes back only where the shuffle wrote last: a node that React has rewritten meanwhile is left alone.
  for (const item of run.items) {
    if (item.node.isConnected && item.node.nodeValue === item.last) item.node.nodeValue = item.text;
  }
  for (const [el, saved] of run.styles) Object.assign(el.style, saved);
  for (const root of run.roots) root.removeAttribute('aria-busy');
  run = null;
}

/**
 * Shuffles the visible text inside `roots` for `ticks` steps (Infinity until stopShuffle). On an arriving page the
 * labels that scramble on their own ([data-scr]) are left to do so.
 */
export function startShuffle(roots: (Element | null)[], ticks: number, arriving: boolean) {
  stopShuffle();
  const targets = roots.filter((root): root is Element => root !== null);
  const viewport = innerHeight;
  const items: Item[] = [];
  const parents = new Set<HTMLElement>();
  const heights = new Map<HTMLElement, string>();
  const range = document.createRange();

  // Read first: the text on screen, and the height of every block that holds some of it.
  for (const root of targets) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
      const value = node.nodeValue ?? '';
      const parent = node.parentElement;
      if (!/\S\S/.test(value) || !parent || parent.closest(SKIP)) continue;
      if (arriving && parent.hasAttribute('data-scr')) continue;
      range.selectNodeContents(node);
      const rect = range.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= viewport || !rect.width) continue;

      items.push({ node, text: value, last: value });
      parents.add(parent);
      let block: HTMLElement | null = parent;
      while (block && block !== root && isInline(block)) block = block.parentElement;
      if (block && block !== root && !heights.has(block)) heights.set(block, getComputedStyle(block).height);
    }
  }
  if (!items.length) return;

  // Then write.
  const styles = new Map<HTMLElement, Record<string, string>>();
  const set = (
    el: HTMLElement,
    property: 'fontKerning' | 'fontVariantLigatures' | 'minHeight' | 'maxHeight',
    value: string,
  ) => {
    let saved = styles.get(el);
    if (!saved) styles.set(el, (saved = {}));
    if (!(property in saved)) saved[property] = el.style[property];
    el.style[property] = value;
  };
  for (const el of parents) {
    set(el, 'fontKerning', 'none');
    set(el, 'fontVariantLigatures', 'none');
  }
  // min and max rather than height, so a flex item keeps its share. The .005 px makes up for the rounding of the
  // computed value, which could otherwise land one layout unit short.
  for (const [block, height] of heights) {
    if (!height.endsWith('px')) continue;
    const value = `${parseFloat(height) + 0.005}px`;
    set(block, 'minHeight', value);
    set(block, 'maxHeight', value);
  }
  for (const root of targets) root.setAttribute('aria-busy', 'true');

  let step = 0;
  const current: Run = { items, styles, roots: targets, timer: 0 };
  run = current;
  const tick = () => {
    if (run !== current) return;
    if (step++ >= ticks) {
      stopShuffle();
      return;
    }
    for (const item of items) {
      if (item.dead || !item.node.isConnected || item.node.nodeValue !== item.last) {
        item.dead = true;
        continue;
      }
      item.last = item.last.replace(/\S+/g, shuffleWord);
      item.node.nodeValue = item.last;
    }
  };
  tick();
  current.timer = window.setInterval(tick, TICK);
}

if (!isPrerender) {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopShuffle();
  });
}
