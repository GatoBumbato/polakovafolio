import type { CSSProperties } from 'react';
import { gameCopy } from '@/content/game/copy';
import type { Hideout } from '@/content/game/types';

interface MouseSpotProps {
  spot: Hideout['spot'];
  found: boolean;
  onFind: () => void;
}

/**
 * The place to click or tap for the mouse: a round button over the part that peeks out. It lies above every prop,
 * so the prop the mouse hides under never takes the click, and the keyboard reaches the mouse as well.
 */
export function MouseSpot({ spot, found, onFind }: MouseSpotProps) {
  return (
    <button
      type="button"
      className="mouse-spot"
      style={{ '--x': spot.x, '--y': spot.y, '--radius': spot.radius } as CSSProperties}
      aria-label={found ? gameCopy.spotFound : gameCopy.spot}
      disabled={found}
      onClick={onFind}
    />
  );
}
