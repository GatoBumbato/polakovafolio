import type { ComponentPropsWithRef, CSSProperties } from 'react';
import type { SpriteName } from '@/content/game/sprites';
import { cx } from '@/lib/cx';
import { spriteUrl } from '@/lib/gameSprites';
import { placementStyle } from './spriteStyle';

interface SceneSpriteProps extends ComponentPropsWithRef<'span'> {
  sprite: SpriteName;
  /** In scene units, to the object's own centre. */
  x: number;
  y: number;
  /** Clockwise, in degrees. */
  rotate?: number;
  scale?: number;
  /** Its place in the row of sprites, which staggers the entrance. */
  order?: number;
  imageClassName?: string;
}

/** One picture in a scene, at its true size. The frame carries place and turn; effects go on the picture inside. */
export function SceneSprite({
  sprite,
  x,
  y,
  rotate,
  scale,
  order = 0,
  className,
  imageClassName,
  style,
  onAnimationEnd,
  ...frame
}: SceneSpriteProps) {
  return (
    <span
      {...frame}
      className={cx('scene-sprite', className)}
      style={{ ...placementStyle(sprite, x, y, rotate, scale), '--i': order, ...style } as CSSProperties}
    >
      <img
        className={cx('scene-sprite__image', imageClassName)}
        src={spriteUrl(sprite)}
        alt=""
        draggable={false}
        onAnimationEnd={onAnimationEnd}
      />
    </span>
  );
}
