/**
 * A stage is drawn as large as shows all of it. In a box of other proportions it may grow a little further, up to
 * this much, so that the things on it reach the edges of the box; what then hangs over the edge is cut off.
 */
export const OVERFILL = 1.12;

interface Size {
  width: number;
  height: number;
}

/** Pixels per scene unit for a stage in a box of the given size: what the stylesheet works out for `--unit`. */
export function stageUnit(box: Size, stage: Size) {
  const across = box.width / stage.width;
  const down = box.height / stage.height;
  return Math.min(Math.max(across, down), Math.min(across, down) * OVERFILL);
}
