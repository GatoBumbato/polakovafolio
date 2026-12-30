/**
 * The camera every picture of the game was rendered with, and the floor drawn. It hangs over the middle of the stage
 * and looks down at it, near enough for tall things to lean away from the middle. Were it tilted, what lies further
 * back, higher on the screen, would be smaller: `depthScale` says by how much. Written with the pictures; do not edit.
 */
export const view = {
  /** How steeply the camera looks down, in degrees above the horizon: 90 is straight down. */
  elevation: 90,
  /** Its distance from the middle of the stage, in scene units. */
  distance: 120,
  /** The stages the floor, the first screen and the hiding places are drawn on, in scene units. */
  stages: {
    wide: { width: 96, height: 54 },
    tall: { width: 50, height: 93 },
  },
} as const;

const COTANGENT = 1 / Math.tan((view.elevation * Math.PI) / 180);

/**
 * How large a thing standing on the floor looks at one height of the stage, against the same thing in the stage's
 * middle. `y` is measured down from the top of a stage `height` high.
 */
export const depthScale = (y: number, height: number) => 1 + ((y - height / 2) / view.distance) * COTANGENT;
