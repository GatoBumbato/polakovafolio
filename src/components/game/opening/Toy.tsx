import type { CSSProperties } from 'react';
import { cx } from '@/lib/cx';
import { toys, type ToyKind, type ToyName } from '@/content/game/toys';
import { shadowUrl, spriteUrl } from '@/lib/gameSprites';
import { placementStyle } from '@/components/game/scene/spriteStyle';
import './Toy.scss';

interface ToyProps {
  sprite: ToyName;
  x: number;
  y: number;
  turn?: number;
  /** Its place in the row of things, which staggers the entrance. */
  order: number;
  /** It lies there already and does not pop in. */
  still?: boolean;
}

/** A thing lying on the title page, over its shadow. */
export function Toy({ sprite, x, y, turn = 0, order, still }: ToyProps) {
  const { shadow, cast }: ToyKind = toys[sprite];
  // However a flat thing is turned, its shadow lies on the side away from the light: the way there is turned back.
  const [right, down] = cast;
  const angle = (-turn * Math.PI) / 180;
  const across = right * Math.cos(angle) - down * Math.sin(angle);
  const along = right * Math.sin(angle) + down * Math.cos(angle);
  const length = (units: number) => `calc(var(--unit) * ${units.toFixed(3)})`;

  return (
    <span
      className={cx('scene-sprite', 'toy', still && 'scene-sprite--still')}
      style={{ ...placementStyle(sprite, x, y, turn), '--i': order } as CSSProperties}
    >
      <span className="toy__floor" style={{ translate: `${length(across)} ${length(along)}` }}>
        <img
          className="toy__shadow"
          src={shadowUrl(shadow)}
          alt=""
          draggable={false}
          style={{ marginLeft: length(-right), marginTop: length(-down) }}
        />
      </span>
      <img className="toy__thing" src={spriteUrl(sprite)} alt="" draggable={false} />
    </span>
  );
}
