import { useEffect, useRef, useState } from 'react';
import { opening } from '@/content/game/opening';
import { gaits, RUN_IN, RUN_OFF } from '@/content/game/run';
import type { Layout } from '@/content/game/types';
import { depthScale, view } from '@/content/game/view';
import { useElementSize } from '@/hooks/useElementSize';
import { cx } from '@/lib/cx';
import { prefersReducedMotion } from '@/lib/env';
import { MouseSpot } from './MouseSpot';
import { SceneRunner } from './SceneRunner';
import { SceneSprite } from './SceneSprite';
import { SceneStage } from './SceneStage';
import { stageUnit } from './stageUnit';
import { TitleThings } from '@/components/game/opening/TitleThings';
import './GameScene.scss';

/** The found mouse freezes where it hides for this long; then it bolts. */
const STARTLE = 280;
/** For a visitor who asked for less motion nothing runs: the found mouse stays in sight this long instead. */
const STILL_HOLD = 750;
/** The middle of the running cat keeps this far from the scene's top and bottom. */
const CAT_MARGIN = 9;
/** No kept thing lies nearer to the hidden mouse than this. */
const CLEARING = 11;

interface GameSceneProps {
  layout: Layout;
  /** The first hiding place: the things of the title page stay where they lay, and the place fills in round them. */
  first: boolean;
  found: boolean;
  /** The mouse gives itself away, for a visitor who has been looking for a while. */
  hinting: boolean;
  onFind: () => void;
  /** The found mouse has run off, and the cat after it. */
  onCaught: () => void;
}

/**
 * A hiding place: one picture of the whole 3D scene, the mouse in its hiding place over it (cut away wherever a thing
 * stands in front of it), and the spot to find it by.  Once found, the
 * mouse climbs out on top of what hid it and runs off, the cat after it; what moves across the scene is drawn as large as its place on
 * the floor makes it.
 */
export function GameScene({ layout, first, found, hinting, onFind, onCaught }: GameSceneProps) {
  const { width, height, scene, mouse } = layout;
  const boxRef = useRef<HTMLSpanElement>(null);
  const box = useElementSize(boxRef);
  const unit = stageUnit(box, layout);
  const room = unit > 0 ? { width: box.width / unit, height: box.height / unit } : layout;
  const page = width === view.stages.tall.width ? opening.tall : opening.wide;
  // Nothing of them may lie over the mouse or its spot.
  const kept = page.things.filter(({ x, y }) => Math.hypot(x - mouse.x, y - mouse.y) > CLEARING);
  /** What the found mouse is doing: still hidden, climbing out on top of the thing, or running. */
  const [escape, setEscape] = useState<'hidden' | 'climbing' | 'running'>('hidden');
  const catAt = {
    x: width + RUN_IN,
    y: Math.min(height - CAT_MARGIN, Math.max(CAT_MARGIN, mouse.y)),
  };

  useEffect(() => {
    if (!found) return;
    const startle = setTimeout(
      () => {
        if (prefersReducedMotion) onCaught();
        else setEscape('climbing');
      },
      prefersReducedMotion ? STILL_HOLD : STARTLE,
    );
    return () => clearTimeout(startle);
  }, [found, onCaught]);

  return (
    <>
      <span ref={boxRef} className="game-scene__box" />
      <SceneStage className={cx('game-scene', first && 'game-scene--filling')} width={width} height={height}>
        <SceneSprite sprite={scene} x={0} y={0} className="scene-sprite--still scene-picture" />
        {first && <TitleThings things={kept} stage={layout} room={room} still />}
        {escape === 'climbing' && (
          <SceneSprite
            className="scene-runner"
            imageClassName="scene-runner__climb"
            sprite="mouse-run-0"
            x={mouse.x}
            y={mouse.y}
            scale={depthScale(mouse.y, height)}
            onAnimationEnd={() => setEscape('running')}
          />
        )}
        {escape === 'running' && (
          <>
            <SceneRunner
              gait={gaits.mouse}
              from={mouse}
              scale={depthScale(mouse.y, height)}
              until={-RUN_OFF}
              across={width}
            />
            <SceneRunner
              gait={gaits.cat}
              from={catAt}
              scale={depthScale(catAt.y, height)}
              until={-RUN_OFF}
              across={width}
              onGone={onCaught}
            />
          </>
        )}
        {escape === 'hidden' && (
          <SceneSprite
            sprite={mouse.sprite}
            x={mouse.x}
            y={mouse.y}
            className="scene-sprite--still scene-sprite--hidden"
            imageClassName={cx(hinting && !found && 'is-hinting', found && 'is-startled')}
          />
        )}
        <MouseSpot spot={mouse.spot} found={found} onFind={onFind} />
      </SceneStage>
    </>
  );
}
