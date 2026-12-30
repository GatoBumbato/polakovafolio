import { useCallback, useRef, type TransitionEvent } from 'react';
import { createPortal } from 'react-dom';
import { rememberGame } from '@/app/game';
import { gameCopy } from '@/content/game/copy';
import { levels } from '@/content/game/levels';
import { cx } from '@/lib/cx';
import { prefersReducedMotion } from '@/lib/env';
import { GameHud, type HudAction } from '@/components/game/hud/GameHud';
import { GameOpening } from '@/components/game/opening/GameOpening';
import { useTallStage } from '@/components/game/opening/openingStage';
import { SceneBox } from '@/components/game/scene/SceneBox';
import { GameScene } from '@/components/game/scene/GameScene';
import { useDialogKeys } from './hooks/useDialogKeys';
import { useGrowFromTitlePage } from './hooks/useGrowFromTitlePage';
import { useHideAndSeek } from './hooks/useHideAndSeek';
import { useMouseHint } from './hooks/useMouseHint';
import { usePageLock } from './hooks/usePageLock';
import './MouseGame.scss';

/** How far the title page that the game starts from lies from the window's top and bottom, in pixels. */
export interface TitlePageBox {
  top: number;
  bottom: number;
}

interface MouseGameProps {
  /**
   * The title page on the home page, when the game was started there. The game takes over right where it lies, with the
   * animals already running, and grows to the whole window.
   */
  from?: TitlePageBox;
  /** The game starts to leave: the page under it may come to life. */
  onRelease: () => void;
  /** The game is off the screen. */
  onGone: () => void;
}

/**
 * Mouse hide-and-seek. A cat has lost a mouse; the visitor finds it in one hiding place after another, and after the
 * last one the game slides away like the loader, back to the page it was opened from. It can be skipped at any point.
 */
export function MouseGame({ from, onRelease, onGone }: MouseGameProps) {
  const tall = useTallStage();
  const inPlace = useGrowFromTitlePage(!!from);
  const rootRef = useRef<HTMLDivElement>(null);

  const onLeave = useCallback(
    (how: 'skipped' | 'finished') => {
      rememberGame(how);
      onRelease();
      if (prefersReducedMotion) onGone();
    },
    [onRelease, onGone],
  );
  const game = useHideAndSeek({ tall, fromTitlePage: !!from, rootRef, onLeave });
  const { phase, stage, index, level, layout, found, won, playing, leave, start, flee, catchUp } = game;
  const skip = useCallback(() => leave('skipped'), [leave]);

  usePageLock(phase !== 'leaving');
  const { hinting, stopHint } = useMouseHint(playing && index >= 0 && !found, index);
  const onKeyDown = useDialogKeys(skip);

  const find = () => {
    stopHint();
    game.find();
    // The spot's button is spent once the mouse is found; the keyboard goes back to the game itself.
    rootRef.current?.focus({ preventScroll: true });
  };

  const onTransitionEnd = (event: TransitionEvent) => {
    if (phase === 'leaving' && event.target === event.currentTarget) onGone();
  };

  // The first screen has its words on its own card; a hiding place has them under the header's row.
  let place = '';
  let text: string | undefined;
  let aside: string | undefined;
  if (level) {
    place = gameCopy.place(index + 1, levels.length, level.name);
    text = found ? (won ? gameCopy.won(levels.length) : gameCopy.found) : gameCopy.ask;
    if (found) aside = won ? gameCopy.back : gameCopy.next;
  }
  // The button keeps its place while the animals run, so the card does not change under them.
  const action: HudAction = { label: gameCopy.start, run: start, spent: stage === 'fleeing' };

  return createPortal(
    <div
      ref={rootRef}
      className={cx(
        'mouse-game',
        `mouse-game--${phase}`,
        inPlace && 'mouse-game--in-place',
        from && stage === 'fleeing' && 'mouse-game--continued',
      )}
      role="dialog"
      aria-modal="true"
      aria-label={gameCopy.name}
      tabIndex={-1}
      style={inPlace ? from : undefined}
      onKeyDown={onKeyDown}
      onTransitionEnd={onTransitionEnd}
    >
      {phase !== 'loading' && (
        <>
          <GameHud place={place} text={text} aside={aside} onSkip={won ? undefined : skip} />
          <SceneBox tall={tall} screen={level?.id ?? 'opening'}>
            {level && layout ? (
              <GameScene
                layout={layout}
                first={index === 0}
                found={found}
                hinting={hinting}
                onFind={find}
                onCaught={catchUp}
              />
            ) : (
              <GameOpening
                tall={tall}
                text={gameCopy.lead}
                aside={gameCopy.task(levels.length)}
                action={action}
                fleeing={stage === 'fleeing'}
                onFled={flee}
              />
            )}
          </SceneBox>
        </>
      )}
    </div>,
    document.body,
  );
}
