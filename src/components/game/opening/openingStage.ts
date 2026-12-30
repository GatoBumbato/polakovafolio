import { opening } from '@/content/game/opening';
import { gaits } from '@/content/game/run';
import type { SpriteName } from '@/content/game/sprites';
import { toys } from '@/content/game/toys';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { loadPictures, shadowUrl, spriteUrl } from '@/lib/gameSprites';

/** A window much taller than it is wide (a phone held upright) gets the tall layout of every screen. */
export const TALL_QUERY = '(max-aspect-ratio: 4/5)';
/** A screen appears once its pictures are in, or after this long without them. */
const LOAD_TIMEOUT = 4000;

export const useTallStage = () => useMediaQuery(TALL_QUERY);

const { leg } = opening.cat;
/** The picture of the cat's leg at rest. */
export const restingLeg = Math.round((leg.swing.rest - leg.first) / leg.step);

/** The cat at rest and the mouse. */
export const animals: SpriteName[] = [
  'cat-body',
  ...leg.frames.slice(restingLeg, restingLeg + 1),
  'mouse-opening',
];

/** What the title page shows at first: the floor, the animals, and the things with their shadows. */
export function openingPictures(tall: boolean): string[] {
  const { things } = tall ? opening.tall : opening.wide;
  return [
    spriteUrl(tall ? 'floor-tall' : 'floor-wide'),
    ...animals.map((sprite) => spriteUrl(sprite)),
    ...things.flatMap(({ sprite }) => [spriteUrl(sprite), shadowUrl(toys[sprite].shadow)]),
  ];
}
/** The phases of both runs: fetched while the visitor reads the title page. */
export const runPictures = [...gaits.mouse.frames, ...gaits.cat.frames].map((sprite) => spriteUrl(sprite));

export const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
export const loaded = (urls: string[]) => Promise.race([loadPictures(urls), wait(LOAD_TIMEOUT)]);
