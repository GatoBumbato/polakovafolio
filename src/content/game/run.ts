import type { SpriteName } from './sprites';

/** How one of the animals runs: the phases of a stride, drawn in turn, and how far each phase carries it. */
export interface Gait {
  /** The phases of one stride, heading left. */
  frames: SpriteName[];
  /** Scene units covered per phase at full size, and how long a phase is shown, in ms. */
  stride: number;
  beat: number;
}

export const gaits = {
  mouse: {
    frames: ['mouse-run-0', 'mouse-run-1', 'mouse-run-2', 'mouse-run-3', 'mouse-run-4', 'mouse-run-5'],
    stride: 5,
    beat: 50,
  },
  cat: {
    frames: ['cat-run-0', 'cat-run-1', 'cat-run-2', 'cat-run-3', 'cat-run-4', 'cat-run-5'],
    stride: 7,
    beat: 62,
  },
} satisfies Record<string, Gait>;

/**
 * Where a run ends and where a chase comes in from, in scene units beyond the stage's left and right edges:
 * far enough to be out of sight in a window much wider than the stage.
 */
export const RUN_OFF = 60;
export const RUN_IN = 50;
