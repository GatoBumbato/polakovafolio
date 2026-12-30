/**
 * The things of the title page are laid out on the stage, and a window is rarely of its proportions. These move what
 * lies scattered out to the edges of the box the stage is in, so no screen keeps a bare strip round a huddle of them.
 * All lengths are scene units; `room` is the box as large as it is in them.
 */

/** How near to the edge of the box the middle of a thing may lie. */
const RIM = 2;
/** Under one, so that what lies near the middle moves outwards more than in proportion. */
const OUTWARDS = 0.85;

/** A place along one side of the stage, carried along the same side of the box. */
export function spread(at: number, side: number, room: number): number {
  const middle = side / 2;
  const half = room / 2 - RIM;
  // A box that cuts the stage off only pulls in what would lie outside it.
  if (half <= middle) return Math.min(middle + half, Math.max(middle - half, at));
  const share = (at - middle) / middle;
  return middle + Math.sign(share) * Math.abs(share) ** OUTWARDS * half;
}

/** How far the box reaches past the stage on either side. */
export const beyond = (side: number, room: number) => Math.max(0, (room - side) / 2);

/**
 * The same for a picture that reaches `before` and `after` its own point: a large thing is kept whole inside the box,
 * where a small one may lie right at the edge.
 */
export function spreadWhole(at: number, before: number, after: number, side: number, room: number): number {
  const from = (side - room) / 2;
  return Math.min(from + room - after, Math.max(from + before, spread(at, side, room)));
}
