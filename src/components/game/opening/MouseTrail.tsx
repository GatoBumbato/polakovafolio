import { FootPrint } from './trail/FootPrint';
import { printsAlong } from './trail/prints';

interface MouseTrailProps {
  /** The stage's size, and the points the trail runs through, in scene units. */
  width: number;
  height: number;
  points: [number, number][];
}

/**
 * The mouse's footprints across the first screen: they end where it hides. Drawn in scene units, under everything,
 * as a real mouse leaves them: pads, slender toes and the dots of its claws, hind foot and front foot together.
 */
export function MouseTrail({ width, height, points }: MouseTrailProps) {
  return (
    <svg className="mouse-trail" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {printsAlong(points).map((print) => (
        <FootPrint key={`${print.x.toFixed(2)} ${print.y.toFixed(2)}`} {...print} />
      ))}
    </svg>
  );
}
