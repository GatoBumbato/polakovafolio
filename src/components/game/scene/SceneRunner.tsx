import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import type { Gait } from '@/content/game/run';
import { cx } from '@/lib/cx';
import { SceneSprite } from './SceneSprite';
import './SceneRunner.scss';

const RESERVE = 1.25;

interface SceneRunnerProps {
  gait: Gait;
  /** Where the run starts, in scene units. */
  from: { x: number; y: number };
  /** The animal's size, as a share of the model's. */
  scale?: number;
  /** The run is over once the animal is this far to the left. */
  until: number;
  /** The stage's width in scene units: the way across is measured against it. */
  across: number;
  onGone?: () => void;
}

/**
 * An animal running off to the left: every beat it takes the next pose of its stride while it moves evenly across.
 * Both are left to the browser's own animations, so a busy moment on the page cannot make the run stall.
 */
export function SceneRunner({ gait, from, scale = 1, until, across, onGone }: SceneRunnerProps) {
  const { frames, beat } = gait;
  const reach = gait.stride * scale;
  // Fixed when the run starts: the window may grow under a running animal, and the run must not begin again.
  const [beats] = useState(() => Math.floor((from.x - until) / reach) + 1);
  const [way] = useState(() => (beats * reach * 100) / across);
  const [gone, setGone] = useState(false);
  const reportGone = useEffectEvent(() => onGone?.());
  const moverRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const mover = moverRef.current;
    if (!mover) return;
    let live = true;
    const running: Animation[] = [];
    const poses = [...mover.querySelectorAll<HTMLElement>('.scene-runner')];
    const pictures = [...mover.querySelectorAll('img')].map((picture) =>
      picture.decode().catch(() => undefined),
    );
    // Off it goes once every pose can be drawn.
    let frame = 0;
    // Two more frames once the pictures are decoded, so that every pose is on its layer before the first step.
    const twoFramesOn = () =>
      new Promise<void>((resolve) => {
        frame = requestAnimationFrame(() => (frame = requestAnimationFrame(() => resolve())));
      });
    void Promise.all(pictures)
      .then(twoFramesOn)
      .then(() => {
        if (!live) return;
        // The way is set in pixels: a share of a box that is still growing would be worked out again every frame.
        // The reserve takes the animal out of sight in the window the stage grows into.
        const distance = (mover.offsetWidth * way * RESERVE) / 100;
        const run = mover.animate([{ translate: '0 0' }, { translate: `${-distance.toFixed(1)}px 0` }], {
          duration: beats * beat * RESERVE,
          fill: 'forwards',
        });
        const share = 1 / poses.length;
        poses.forEach((pose, index) => {
          running.push(
            pose.animate(
              [
                { opacity: 1, offset: 0 },
                { opacity: 1, offset: share },
                { opacity: 0, offset: share },
                { opacity: 0, offset: 1 },
              ],
              { duration: poses.length * beat, delay: (index - poses.length) * beat, iterations: Infinity },
            ),
          );
        });
        running.push(run);
        void run.finished.then(
          () => setGone(true),
          () => undefined,
        );
      });
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      running.forEach((animation) => animation.cancel());
    };
  }, [beats, way, beat]);

  useEffect(() => {
    if (gone) reportGone();
  }, [gone]);

  if (gone) return null;

  return (
    <span ref={moverRef} className="scene-runner__mover">
      {frames.map((sprite, index) => (
        <SceneSprite
          key={sprite}
          className={cx('scene-runner', index > 0 && 'is-waiting')}
          sprite={sprite}
          x={from.x}
          y={from.y}
          scale={scale}
        />
      ))}
    </span>
  );
}
