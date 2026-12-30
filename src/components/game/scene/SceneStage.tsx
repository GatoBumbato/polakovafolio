import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { OVERFILL } from './stageUnit';

interface SceneStageProps {
  /** The stage's size in scene units. */
  width: number;
  height: number;
  className?: string;
  children: ReactNode;
}

/**
 * The stage of a screen, drawn to scale in the middle of it. Everything on it is placed in scene units (a centimetre
 * of the things in it), so the floor, a hiding place and the animals all agree on where a thing is and how big.
 */
export function SceneStage({ width, height, className, children }: SceneStageProps) {
  const style = { '--scene-width': width, '--scene-height': height, '--overfill': OVERFILL } as CSSProperties;
  return (
    <div className={cx('scene-stage', className)} style={style}>
      {children}
    </div>
  );
}
