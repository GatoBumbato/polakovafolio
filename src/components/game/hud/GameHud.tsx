import { gameCopy } from '@/content/game/copy';
import { cx } from '@/lib/cx';
import './GameHud.scss';

export interface HudAction {
  label: string;
  run: () => void;
  /** Pressed already: the button keeps its place but is gone. */
  spent?: boolean;
}

interface GameHudProps {
  /** Where the visitor is: the game's name, or which hiding place this is. */
  place: string;
  /** What is going on, and a quieter second sentence. The first screen says it on its own card instead. */
  text?: string;
  aside?: string;
  /** The way past the game; gone once the game is won. */
  onSkip?: () => void;
}

/**
 * The game's words, set like the top of the site itself: the header's row, then one big line in two tones.
 * The portfolio under the game is the same thing in black.
 */
export function GameHud({ place, text, aside, onSkip }: GameHudProps) {
  return (
    <div className="game-hud">
      <div className="game-hud__bar">
        <span className="game-hud__brand">{gameCopy.brand}</span>
        <span className="game-hud__place">{place}</span>
        {onSkip && (
          <button type="button" className="game-hud__skip" onClick={onSkip}>
            {gameCopy.skip}
          </button>
        )}
      </div>
      <div className={cx('game-hud__room', !!text && 'is-open')}>
        <div className="game-hud__clip">
          {text && (
            <p className="game-hud__text text-heading" role="status">
              {text} {aside && <span className="game-hud__aside">{aside}</span>}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
