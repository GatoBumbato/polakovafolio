import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { hasAddresses } from '@/lib/address';
import { prefersReducedMotion } from '@/lib/env';
import { holdScroll } from '@/lib/holdScroll';
import { startShuffle, stopShuffle } from '@/lib/textShuffle';
import { showHead } from './head';
import { currentView, linkTo, viewAt, viewElement, type ViewId } from './routes';

/** How the leaving page shuffles before the next one is there, and how many steps the arriving one takes. */
const LEAVE_MS = 250;
const ARRIVE_TICKS = 4;

/** A case opened in place from the next-project teaser at the foot of the previous one. */
export interface Arrival {
  /** How far the teaser had already moved up past the runway; the page opens scrolled by the same amount. */
  scrollTop: number;
  /** Whether the teaser's picture had finished its reveal. */
  heroRevealed: boolean;
}

interface State {
  view: ViewId;
  /** Increases on every page change, so a page that is shown again starts afresh. */
  visit: number;
  arrival: Arrival | null;
  /** Every page shown so far. */
  seen: ViewId[];
}

const siteFooter = () => document.querySelector('.site-footer');

/** The page a link leads to, when it is one of the site's own and the click asks for it here, not in a new tab. */
function clickedView(e: MouseEvent): ViewId | undefined {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = e.target instanceof Element ? e.target.closest('a') : null;
  if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return;
  return link.hash ? undefined : viewAt(link.pathname);
}

export function useNavigation() {
  const [state, setState] = useState<State>(() => {
    const view = currentView();
    return { view, visit: 0, arrival: null, seen: [view] };
  });
  const view = useRef(state.view);
  const turn = useRef(0);

  const show = useCallback((next: ViewId, arrival: Arrival | null = null) => {
    stopShuffle();
    flushSync(() =>
      setState(({ visit, seen }) => ({
        view: next,
        visit: visit + 1,
        arrival,
        seen: seen.includes(next) ? seen : [...seen, next],
      })),
    );
    view.current = next;
    showHead(next);
    scrollTo({ top: arrival?.scrollTop ?? 0, left: 0, behavior: 'instant' });
  }, []);

  /** Calls off a page change that has only started to shuffle. */
  const stay = useCallback(() => {
    turn.current += 1;
    stopShuffle();
  }, []);

  /** The page change: the text on screen shuffles, then the next page is there and settles in a few steps. */
  const change = useCallback((land: () => void) => {
    const mine = ++turn.current;
    startShuffle([viewElement(view.current), siteFooter()], Infinity, false);
    setTimeout(() => {
      if (mine !== turn.current) return;
      stopShuffle();
      land();
      startShuffle([viewElement(view.current), siteFooter()], ARRIVE_TICKS, true);
    }, LEAVE_MS);
  }, []);

  const go = useCallback(
    (next: ViewId) => {
      if (next === view.current) {
        stay();
        scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      } else if (prefersReducedMotion) show(next);
      else change(() => show(next));
    },
    [change, show, stay],
  );

  /** Opens the next project in place: the teaser on screen becomes the new page's hero, so nothing moves. */
  const openNext = useCallback(
    (id: string, arrival: Arrival) => {
      holdScroll(prefersReducedMotion ? 250 : 650);
      history.pushState(null, '', linkTo(id));
      show(id, arrival);
    },
    [show],
  );

  /** Builds the current page again, e.g. once the locked case study is open. */
  const refresh = useCallback(() => show(view.current), [show]);

  useEffect(() => {
    // Every page starts at its top, also after Back: the browser must not restore a scroll position afterwards.
    history.scrollRestoration = 'manual';
    showHead(view.current);
    // On arrival the browser found no #contact to scroll to, as the page was not there yet; later it finds it itself.
    if (location.hash === '#contact')
      document.getElementById('contact')?.scrollIntoView({ behavior: 'auto' });

    // Back and forward; without addresses, every link as well.
    const onHistory = () => {
      if (!hasAddresses && location.hash === '#contact') return;
      const next = currentView();
      // The same page: a prototype was closed on a phone, or a page change was taken back before it happened.
      if (next === view.current) stay();
      else go(next);
    };
    const onClick = (e: MouseEvent) => {
      const next = clickedView(e);
      if (next === undefined) return;
      e.preventDefault();
      if (location.href !== location.origin + linkTo(next)) history.pushState(null, '', linkTo(next));
      go(next);
    };
    // Without addresses a link to the page that is already open changes nothing, so it leads back to its top here.
    const onHashClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (link?.getAttribute('href') !== (location.hash || '#home') || location.hash === '#contact') return;
      e.preventDefault();
      go(view.current);
    };
    const event = hasAddresses ? 'popstate' : 'hashchange';
    const onAnyClick = hasAddresses ? onClick : onHashClick;
    addEventListener(event, onHistory);
    document.addEventListener('click', onAnyClick);
    return () => {
      removeEventListener(event, onHistory);
      document.removeEventListener('click', onAnyClick);
    };
  }, [go, stay]);

  return { ...state, go, openNext, refresh };
}

interface NavigationApi {
  openNext: (id: string, arrival: Arrival) => void;
  refresh: () => void;
}

export const NavigationContext = createContext<NavigationApi>({ openNext: () => {}, refresh: () => {} });

export const useNavigationApi = () => useContext(NavigationContext);
