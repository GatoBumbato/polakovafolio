import type { CSSProperties } from 'react';
import { gameCopy } from '@/content/game/copy';
import type { TitlePage } from '@/content/game/opening';
import type { HudAction } from './GameHud';

interface GameTitleProps {
  page: TitlePage;
  /** What has happened, and what the visitor is asked to do. */
  text: string;
  aside: string;
  /** The way into the game. */
  action: HudAction;
}

/**
 * The card on the first screen: the game's name in the largest type, what it is about, and the button that starts
 * it. It lies on the floor like a sheet of paper, placed and sized in scene units, so things can lie across it.
 */
export function GameTitle({ page, text, aside, action }: GameTitleProps) {
  const { card, lines, type } = page;
  const style = {
    '--x': card.x,
    '--y': card.y,
    '--w': card.width,
    '--h': card.height,
    '--r': card.turn,
    '--type': type,
  } as CSSProperties;

  return (
    <div className="game-title" style={style}>
      <h2 className="game-title__name" aria-label={gameCopy.name}>
        {lines.map((line) => (
          <span key={line} aria-hidden="true">
            {line}
          </span>
        ))}
      </h2>
      <p className="game-title__text">
        {text} <span className="game-title__aside">{aside}</span>
      </p>
      <button type="button" className="game-title__button" disabled={action.spent} onClick={action.run}>
        {action.label}
      </button>
    </div>
  );
}
