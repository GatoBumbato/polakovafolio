import type { CSSProperties } from 'react';
import type { SpriteName } from '@/content/game/sprites';
import { spriteSize } from '@/lib/gameSprites';

/**
 * Size, position, turn and scale of a placed sprite, handed to the stylesheet, which works in scene units:
 * `.scene-sprite` reads these custom properties.
 */
export function placementStyle(
  sprite: SpriteName,
  x: number,
  y: number,
  rotate = 0,
  scale = 1,
): CSSProperties {
  const { width, height, originX, originY } = spriteSize(sprite);
  return {
    '--w': width,
    '--h': height,
    '--ox': originX,
    '--oy': originY,
    '--x': x,
    '--y': y,
    '--r': rotate,
    '--k': scale,
  } as CSSProperties;
}
