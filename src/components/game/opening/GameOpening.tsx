import { useRef } from 'react';
import { opening } from '@/content/game/opening';
import { gaits, RUN_OFF } from '@/content/game/run';
import { depthScale, view } from '@/content/game/view';
import { cx } from '@/lib/cx';
import { useElementSize } from '@/hooks/useElementSize';
import type { HudAction } from '@/components/game/hud/GameHud';
import { GameTitle } from '@/components/game/hud/GameTitle';
import { MouseTrail } from './MouseTrail';
import { OpeningCat } from './OpeningCat';
import { SceneRunner } from '@/components/game/scene/SceneRunner';
import { SceneSprite } from '@/components/game/scene/SceneSprite';
import { SceneStage } from '@/components/game/scene/SceneStage';
import { beyond } from './spread';
import { stageUnit } from '@/components/game/scene/stageUnit';
import { TitleThings } from './TitleThings';
import './GameOpening.scss';

interface GameOpeningProps {
  /** The window is much taller than it is wide: the tall stage. */
  tall: boolean;
  /** What the card says under the game's name, and the button that starts the game. */
  text: string;
  aside: string;
  action: HudAction;
  /** The pictures are in. Until then only the card lies on the floor. */
  dressed?: boolean;
  /** The screen can be seen, so the cat is awake. */
  awake?: boolean;
  /** The game has started: the mouse bolts and the cat goes after it. */
  fleeing?: boolean;
  /** Both have run off the screen. */
  onFled?: () => void;
}

/**
 * The first screen, a title page on the stage the hiding places use: the card with the game's name, sweets and toys
 * scattered over it, the cat reaching in, and the mouse under the card's edge at the end
 * of its footprints. The animals are drawn as large as their place on the floor makes them.
 */
export function GameOpening({
  tall,
  text,
  aside,
  action,
  dressed = true,
  awake = true,
  fleeing = false,
  onFled,
}: GameOpeningProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef<HTMLSpanElement>(null);
  const box = useElementSize(boxRef);
  const stage = tall ? view.stages.tall : view.stages.wide;
  const page = tall ? opening.tall : opening.wide;
  const { mouse } = page;
  const unit = stageUnit(box, stage);
  // The box in scene units; until it is measured, the stage itself.
  const room = unit > 0 ? { width: box.width / unit, height: box.height / unit } : stage;
  // The cat reaches in from the corner of the screen, and the mouse's footprints come from its edge.
  const cat = {
    ...page.cat,
    x: page.cat.x + beyond(stage.width, room.width),
    y: page.cat.y - beyond(stage.height, room.height),
  };
  const trail = page.trail.map(([x, y], index): [number, number] =>
    index === 0 ? [x + beyond(stage.width, room.width), y] : [x, y],
  );
  const catScale = cat.scale * depthScale(page.cat.y, stage.height);
  const mouseScale = mouse.scale * depthScale(mouse.y, stage.height);

  return (
    <div ref={boxRef} className={cx('game-opening', fleeing && 'game-opening--fleeing')}>
      <SceneStage width={stage.width} height={stage.height}>
        <MouseTrail width={stage.width} height={stage.height} points={trail} />
        {/* The mouse lies under the card: only what sticks out past its edge shows. Whoever goes for it has started. */}
        {dressed && !fleeing && (
          <SceneSprite
            ref={mouseRef}
            sprite="mouse-opening"
            x={mouse.x}
            y={mouse.y}
            rotate={mouse.turn}
            scale={mouseScale}
            onClick={action.spent ? undefined : action.run}
          />
        )}
        <GameTitle page={page} text={text} aside={aside} action={action} />
        {dressed && <TitleThings things={page.things} stage={stage} room={room} />}
        {dressed && !fleeing && (
          <OpeningCat x={cat.x} y={cat.y} scale={catScale} unit={unit} watchRef={mouseRef} awake={awake} />
        )}
        {fleeing && (
          <>
            <SceneRunner
              gait={gaits.mouse}
              from={{ x: mouse.x, y: mouse.y }}
              scale={mouseScale}
              until={-RUN_OFF - stage.width / 4 - beyond(stage.width, room.width)}
              across={stage.width}
            />
            <SceneRunner
              gait={gaits.cat}
              from={{ x: cat.x, y: cat.y }}
              scale={catScale}
              until={-RUN_OFF - stage.width / 4 - beyond(stage.width, room.width)}
              across={stage.width}
              onGone={onFled}
            />
          </>
        )}
      </SceneStage>
    </div>
  );
}
