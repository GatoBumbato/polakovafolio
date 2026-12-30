import { createContext } from 'react';
import { hasAddresses } from '@/lib/address';

/**
 * The game of mouse hide-and-seek starts from its title page, the first thing on the home page. The link at the foot of
 * every page opens it too, and works as an address of its own; that address no longer opens it for a visitor who has
 * skipped the game before.
 */
export const GAME_URL = hasAddresses ? '/?game=1' : '?game=1';

export type GameState = 'open' | 'leaving' | 'gone';

interface GameApi {
  /** Opens the game from an element of the page: its title page, or a link. */
  play: (from: HTMLElement) => void;
  /** The game lies over the page. */
  playing: boolean;
}

export const GameContext = createContext<GameApi>({ play: () => undefined, playing: false });

const CHOICE_KEY = 'mouse-game';

function wasSkipped(): boolean {
  try {
    return localStorage.getItem(CHOICE_KEY) === 'skipped';
  } catch {
    // Storage can be closed to the page (private mode, an embedded viewer): then the address simply opens the game.
    return false;
  }
}

/** How the visitor left the game. */
export function rememberGame(choice: 'skipped' | 'finished') {
  try {
    localStorage.setItem(CHOICE_KEY, choice);
  } catch {
    // See wasSkipped().
  }
}

/** Whether the page was opened by the game's own address. */
export const isGameAsked = () => new URLSearchParams(location.search).get('game') === '1' && !wasSkipped();

/** Takes the game out of the address, so that a reload shows the page. */
export function forgetGameUrl() {
  const url = new URL(location.href);
  if (!url.searchParams.has('game')) return;
  url.searchParams.delete('game');
  history.replaceState(history.state, '', url);
}
