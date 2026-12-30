import { useCallback, useEffect, useRef, useState } from 'react';
import type { Project } from '@/content/types';
import { fileUrl } from '@/lib/address';

/** The prototype waits for its picture to sharpen, or this long at most. */
const LOAD_TIMEOUT = 6000;

/** Everything a case's prototype remembers: whether it has been asked for, which view is on, and where it is open. */
export function usePrototype(prototype: Project['prototype'], views: [string, string][], revealed: boolean) {
  const [requested, setRequested] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [chosen, setChosen] = useState(false);
  const [view, setView] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(false);
  const [sheetHistory, setSheetHistory] = useState<number | null>(null);

  const tryRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  const frameSrc =
    prototype && requested && (revealed || timedOut || chosen)
      ? fileUrl(prototype.src) + (views[view]?.[1] ?? '')
      : null;

  useEffect(() => {
    if (!requested || revealed) return;
    const timer = setTimeout(() => setTimedOut(true), LOAD_TIMEOUT);
    return () => clearTimeout(timer);
  }, [requested, revealed]);

  useEffect(() => {
    if (active) frameRef.current?.focus();
  }, [active]);

  const deactivate = useCallback(() => setActive(false), []);
  const close = useCallback(() => {
    setActive(false);
    tryRef.current?.focus();
  }, []);

  const tryIt = () => {
    setRequested(true);
    setActive(true);
  };

  const chooseView = (index: number) => {
    setView(index);
    setChosen(true);
    setLoaded(false);
    setRequested(true);
    setActive(true);
  };

  const openSheet = () => {
    history.pushState({ sheet: true }, '');
    setSheetHistory(history.length);
  };

  const closeSheet = useCallback((quiet: boolean) => {
    setSheetHistory(null);
    if (!quiet) tryRef.current?.focus();
  }, []);

  const request = () => setRequested(true);
  const markLoaded = () => setLoaded(true);

  return {
    view,
    loaded,
    active,
    sheetHistory,
    frameSrc,
    tryRef,
    frameRef,
    request,
    markLoaded,
    deactivate,
    close,
    tryIt,
    chooseView,
    openSheet,
    closeSheet,
  };
}
