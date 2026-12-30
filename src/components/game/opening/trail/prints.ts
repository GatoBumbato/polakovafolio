/** The length of one step, and how far each foot lands from the line the mouse walks. */
const STRIDE = 2.5;
const STRADDLE = 0.62;
/** A front foot lands this far ahead of the hind foot of its side, and this much nearer the middle. */
const FORE_AHEAD = 0.95;
const FORE_INSET = 0.16;

/** A toe: the way it points from the foot's middle (degrees), how far out it starts, and how long it is. */
interface Toe {
  fan: number;
  from: number;
  length: number;
}

/** The print of one foot: the pads of the palm as [along, across, radius], its toes, and the heel a hind foot drags. */
interface Foot {
  pads: [number, number, number][];
  toes: Toe[];
  heel?: { along: number; length: number; width: number };
}

// A mouse's feet, as they print in dust: a front foot has four slender toes, a hind foot five and a long heel.
// Every toe ends in the dot its claw leaves.
const FORE: Foot = {
  pads: [
    [0, 0, 0.13],
    [0.14, -0.13, 0.085],
    [0.14, 0.13, 0.085],
  ],
  toes: [
    { fan: -58, from: 0.26, length: 0.3 },
    { fan: -19, from: 0.3, length: 0.36 },
    { fan: 19, from: 0.3, length: 0.36 },
    { fan: 58, from: 0.26, length: 0.3 },
  ],
};
const HIND: Foot = {
  pads: [
    [0, 0, 0.15],
    [0.17, -0.15, 0.09],
    [0.17, 0.15, 0.09],
    [0.26, 0, 0.085],
  ],
  toes: [
    { fan: -72, from: 0.3, length: 0.3 },
    { fan: -34, from: 0.36, length: 0.4 },
    { fan: 0, from: 0.4, length: 0.44 },
    { fan: 34, from: 0.36, length: 0.4 },
    { fan: 72, from: 0.3, length: 0.3 },
  ],
  heel: { along: -0.42, length: 0.3, width: 0.1 },
};

export interface Print {
  foot: Foot;
  x: number;
  y: number;
  /** The way the foot points, in degrees clockwise from "to the right", and how clearly it printed. */
  heading: number;
  ink: number;
}

/** A number between 0 and 1 that is always the same for the same step: no two prints are quite alike. */
const chance = (step: number, salt: number) => {
  const wave = Math.sin(step * 12.9898 + salt * 78.233) * 43758.5453;
  return wave - Math.floor(wave);
};

/** The prints along the line through the points: at every stride a hind foot and a front foot, left and right in turn. */
export function printsAlong(points: [number, number][]): Print[] {
  const prints: Print[] = [];
  let carried = 0;
  let step = 0;
  for (let index = 1; index < points.length; index += 1) {
    const [fromX, fromY] = points[index - 1] ?? [0, 0];
    const [toX, toY] = points[index] ?? [0, 0];
    const length = Math.hypot(toX - fromX, toY - fromY);
    if (length === 0) continue;
    const ahead = { x: (toX - fromX) / length, y: (toY - fromY) / length };
    const heading = (Math.atan2(ahead.y, ahead.x) * 180) / Math.PI;
    for (let at = STRIDE - carried; at <= length; at += STRIDE) {
      const side = step % 2 === 0 ? 1 : -1;
      const place = (along: number, across: number) => ({
        x: fromX + ahead.x * along - ahead.y * across,
        y: fromY + ahead.y * along + ahead.x * across,
      });
      // The feet turn out a little, each by its own amount.
      const splay = side * (10 + chance(step, 1) * 14);
      prints.push(
        {
          foot: HIND,
          ...place(at, STRADDLE * side),
          heading: heading + splay,
          ink: 0.55 + chance(step, 2) * 0.45,
        },
        {
          foot: FORE,
          ...place(at + FORE_AHEAD, (STRADDLE - FORE_INSET) * side),
          heading: heading + splay * 0.6,
          ink: 0.45 + chance(step, 3) * 0.45,
        },
      );
      step += 1;
    }
    carried = (carried + length) % STRIDE;
  }
  return prints;
}
