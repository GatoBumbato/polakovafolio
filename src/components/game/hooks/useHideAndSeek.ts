import { useCallback, useEffect, useState, type RefObject } from 'react';
import { levels } from '@/content/game/levels';
import type { Layout } from '@/content/game/types';
import { prefersReducedMotion } from '@/lib/env';
import { loadPictures, spriteUrl } from '@/lib/gameSprites';
import { loaded, openingPictures, runPictures, wait } from '../opening/openingStage';

/** After the last chase the game closes by itself, this much later. */
const WIN_HOLD = 900;

const picturesOf = ({ scene, mouse }: Layout) => [spriteUrl(scene), spriteUrl(mouse.sprite)];

export type Phase = 'loading' | 'playing' | 'leaving';
/** Where the visitor is: on the first screen, watching the animals run off it, or in a hiding place (its index). */
type Stage = 'opening' | 'fleeing' | number;

interface HideAndSeekOptions {
  tall: boolean;
  /** Started on the home page's title page, with the animals already running. */
  fromTitlePage: boolean;
  /** The dialog, which takes the keyboard at the start of each screen. */
  rootRef: RefObject<HTMLDivElement | null>;
  onLeave: (how: 'skipped' | 'finished') => void;
}

/** The course of the game: which screen is on, what has been found, and fetching what comes next. */
export function useHideAndSeek({ tall, fromTitlePage, rootRef, onLeave }: HideAndSeekOptions) {
  const [phase, setPhase] = useState<Phase>(fromTitlePage ? 'playing' : 'loading');
  const [stage, setStage] = useState<Stage>(fromTitlePage ? 'fleeing' : 'opening');
  /** The animals have run off the first screen. */
  const [fled, setFled] = useState(fromTitlePage && prefersReducedMotion);
  /** The hiding place in which the mouse has been found (none at first), and the one the chase has left. */
  const [foundIn, setFoundIn] = useState(-1);
  const [caughtIn, setCaughtIn] = useState(-1);

  const index = typeof stage === 'number' ? stage : -1;
  const level = levels[index];
  const layoutOf = useCallback((at: number) => (tall ? levels[at]?.tall : levels[at]?.wide), [tall]);
  const layout = layoutOf(index);
  const found = index >= 0 && foundIn === index;
  const won = found && index === levels.length - 1;
  const playing = phase === 'playing';

  const leave = useCallback(
    (how: 'skipped' | 'finished') => {
      setPhase('leaving');
      onLeave(how);
    },
    [onLeave],
  );

  const start = () => {
    setStage('fleeing');
    // Nothing runs for a visitor who asked for less motion: the first hiding place simply follows.
    if (prefersReducedMotion) setFled(true);
  };
  const find = () => setFoundIn(index);
  const flee = useCallback(() => setFled(true), []);
  const catchUp = useCallback(() => setCaughtIn(index), [index]);

  // Each screen starts with the keyboard on the game itself: the buttons on top come first, then the mouse.
  useEffect(() => {
    rootRef.current?.focus({ preventScroll: true });
  }, [stage, rootRef]);

  useEffect(() => {
    let live = true;
    void loaded(openingPictures(tall)).then(() => {
      if (live) setPhase((now) => (now === 'loading' ? 'playing' : now));
      void loadPictures(runPictures);
    });
    return () => {
      live = false;
    };
  }, [tall]);

  // The pictures of the next hiding place are fetched while the visitor is busy with this one.
  useEffect(() => {
    const next = layoutOf(index + 1);
    if (next) void loadPictures(picturesOf(next));
  }, [index, layoutOf]);

  // The animals are off the first screen: the first hiding place, once its pictures are in.
  useEffect(() => {
    if (stage !== 'fleeing' || !fled) return;
    let live = true;
    const first = layoutOf(0);
    void (first ? loaded(picturesOf(first)) : Promise.resolve()).then(() => {
      if (!live) return;
      if (first) setStage(0);
      else leave('finished');
    });
    return () => {
      live = false;
    };
  }, [stage, fled, layoutOf, leave]);

  // The chase has left a hiding place: on to the next one, or, after the last, back to the page.
  useEffect(() => {
    if (!playing || index < 0 || caughtIn !== index) return;
    let live = true;
    const next = layoutOf(index + 1);
    void (next ? loaded(picturesOf(next)) : wait(WIN_HOLD)).then(() => {
      if (!live) return;
      if (next) setStage(index + 1);
      else leave('finished');
    });
    return () => {
      live = false;
    };
  }, [playing, caughtIn, index, layoutOf, leave]);

  return { phase, stage, index, level, layout, found, won, playing, leave, start, find, flee, catchUp };
}
