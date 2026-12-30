import { view } from '@/content/game/view';
import { SceneSprite } from './SceneSprite';
import { SceneStage } from './SceneStage';

interface GameFloorProps {
  /** The window is much taller than it is wide: the floor of the tall stage. */
  tall: boolean;
}

/**
 * The tiled floor every screen lies on: one drawing, made with the camera the pictures were rendered with and laid by
 * the same stage, so the tiles run under the things exactly as they did in the 3D scene. It stays while screens change.
 */
export function GameFloor({ tall }: GameFloorProps) {
  const stage = tall ? view.stages.tall : view.stages.wide;
  return (
    <div className="scene-box__floor" aria-hidden="true">
      <SceneStage width={stage.width} height={stage.height}>
        <SceneSprite
          sprite={tall ? 'floor-tall' : 'floor-wide'}
          x={0}
          y={0}
          className="scene-sprite--still"
        />
      </SceneStage>
    </div>
  );
}
