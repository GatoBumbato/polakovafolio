import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getHeaderHeight } from '@/lib/layout';
import { forgetGameUrl, isGameAsked, type GameState } from './game';

/** Where the game's title page lies now, with the row the header takes above it. */
function boxOf(titlePage: HTMLElement) {
  const { top, bottom } = titlePage.getBoundingClientRect();
  return { top: top - getHeaderHeight(), bottom: innerHeight - bottom };
}

/** The statement under the game's title page: what the portfolio starts with. */
const statement = () => document.getElementById('hero-title');

/** Opening and closing the game, and where the page and the keyboard go afterwards. */
export function useGameLauncher() {
  const [gameFirst] = useState(isGameAsked);
  const [game, setGame] = useState<GameState>(gameFirst ? 'open' : 'gone');
  /** The link the game was opened from: back to it afterwards. From the title page, on to the statement under it. */
  const gameLink = useRef<HTMLElement>(null);
  const [titlePage, setTitlePage] = useState<ReturnType<typeof boxOf>>();

  const openGame = useCallback((from: HTMLElement) => {
    const isLink = from.matches('a');
    gameLink.current = isLink ? from : null;
    setTitlePage(isLink ? undefined : boxOf(from));
    setGame('open');
  }, []);
  const releaseGame = useCallback(() => {
    forgetGameUrl();
    setGame('leaving');
    if (!gameLink.current) statement()?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, []);
  const closeGame = useCallback(() => setGame('gone'), []);

  // The keyboard goes back once the page can be reached again, which is only after the game has let go of it.
  const wasPlaying = useRef(false);
  useEffect(() => {
    if (game !== 'gone') wasPlaying.current = true;
    else if (wasPlaying.current) {
      wasPlaying.current = false;
      (gameLink.current ?? statement())?.focus({ preventScroll: true });
    }
  }, [game]);

  const playing = game === 'open';
  const gameApi = useMemo(() => ({ play: openGame, playing }), [openGame, playing]);

  return { gameFirst, game, titlePage, gameApi, releaseGame, closeGame };
}
