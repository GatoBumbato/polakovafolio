import { useRef, type CSSProperties, type RefObject } from 'react';
import { opening } from '@/content/game/opening';
import { spriteSize } from '@/lib/gameSprites';
import { usePawFollow } from './usePawFollow';
import { restingLeg } from './openingStage';
import { SceneSprite } from '@/components/game/scene/SceneSprite';

const { leg } = opening.cat;

/** The one picture of the leg, and the swing it shows. */
const LEG = leg.frames[restingLeg] ?? 'cat-arm-0';
/** Where the shoulder sits in it, as shares of the frame. */
const pivotStyle = (() => {
  const { width, height, originX, originY } = spriteSize(LEG);
  return {
    '--pivot-x': `${((originX + leg.pivot.x / width) * 100).toFixed(2)}%`,
    '--pivot-y': `${((originY + leg.pivot.y / height) * 100).toFixed(2)}%`,
  } as CSSProperties;
})();

interface OpeningCatProps {
  /** The cat's own point on the floor, in scene units, and how large it is drawn there. */
  x: number;
  y: number;
  scale: number;
  /** Pixels per scene unit. */
  unit: number;
  /** What the cat reaches for when the visitor's pointer is still: the mouse. */
  watchRef: RefObject<HTMLElement | null>;
  /** Out of sight the paw rests. */
  awake: boolean;
}

/**
 * The cat on the first screen, seen from above. It crouches and breathes, and the leg it reaches with follows the
 * pointer, or the mouse when the pointer rests. The leg is one picture turned round the shoulder, so it moves
 * without a jump; the frames run only while it is on its way, and its patting is left to the stylesheet. For a
 * visitor who asked for less motion, the leg rests.
 */
export function OpeningCat({ x, y, scale, unit, watchRef, awake }: OpeningCatProps) {
  const pointRef = useRef<HTMLSpanElement>(null);
  const legRef = useRef<HTMLSpanElement>(null);
  const swingRef = useRef<number>(leg.swing.rest);

  usePawFollow({ pointRef, legRef, swingRef, scale, unit, watchRef, awake });

  return (
    <>
      <span ref={pointRef} className="opening-cat" style={{ '--x': x, '--y': y } as CSSProperties} />
      <SceneSprite
        ref={legRef}
        className="scene-sprite--still opening-cat__leg"
        sprite={LEG}
        x={x}
        y={y}
        scale={scale}
        style={pivotStyle}
      />
      <SceneSprite className="opening-cat__body" sprite="cat-body" x={x} y={y} scale={scale} order={1} />
    </>
  );
}
