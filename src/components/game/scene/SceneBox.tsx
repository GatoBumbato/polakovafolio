import type { ReactNode } from 'react';
import { GameFloor } from './GameFloor';
import './SceneBox.scss';

interface SceneBoxProps {
  /** The window is much taller than it is wide: the tall stage. */
  tall: boolean;
  /** Names the screen that lies on the floor: a new one fades in. */
  screen: string;
  children: ReactNode;
}

/** The tiled floor and one screen on it. They share a box, so both draw the same stage in it. */
export function SceneBox({ tall, screen, children }: SceneBoxProps) {
  return (
    <div className="scene-box">
      <GameFloor tall={tall} />
      <div key={screen} className="scene-box__screen">
        {children}
      </div>
    </div>
  );
}
