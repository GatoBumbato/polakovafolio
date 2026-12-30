import type { SpriteName } from './sprites';
import type { ToyName } from './toys';

/** The reaching leg, one picture for every few degrees of its swing. */
const LEG_FRAMES: SpriteName[] = [
  'cat-arm-0',
  'cat-arm-1',
  'cat-arm-2',
  'cat-arm-3',
  'cat-arm-4',
  'cat-arm-5',
  'cat-arm-6',
  'cat-arm-7',
  'cat-arm-8',
  'cat-arm-9',
  'cat-arm-10',
  'cat-arm-11',
  'cat-arm-12',
  'cat-arm-13',
  'cat-arm-14',
  'cat-arm-15',
  'cat-arm-16',
];

/** A thing lying on the title page: its picture, where its own point lies on the stage, and how it is turned. */
export interface Scattered {
  sprite: ToyName;
  x: number;
  y: number;
  /** Clockwise, in degrees. */
  turn?: number;
}

/** The title page of one stage: the card with the game's name, and everything that lies on and round it. */
export interface TitlePage {
  /** The cat and the mouse: their own points on the floor, and how large. The mouse hides under the card's edge. */
  cat: { x: number; y: number; scale: number };
  /** `turn`: clockwise in degrees from the way its picture looks, which is to the left. */
  mouse: { x: number; y: number; scale: number; turn?: number };
  /** The card the title is printed on, from its top left corner, and how far it is turned. */
  card: { x: number; y: number; width: number; height: number; turn: number };
  /** The name's lines, and the height of its type. */
  lines: string[];
  type: number;
  /** Sweets, toys and sewing things, scattered over the card and the floor; later ones lie on earlier ones. */
  things: Scattered[];
  /** The way the mouse came: its footprints run through these points to where it hides. */
  trail: [number, number][];
}

const wide: TitlePage = {
  cat: { x: 88, y: 11, scale: 1 },
  mouse: { x: 17.5, y: 14, scale: 1.15 },
  card: { x: 16, y: 6, width: 64, height: 41, turn: -1.5 },
  lines: ['Mouse', 'hide-and-seek'],
  type: 9,
  things: [
    { sprite: 'cheese-bitten', x: 50, y: 52.5 },
    { sprite: 'yarn-small', x: 6.5, y: 25.5 },
    { sprite: 'pincushion-mouse', x: 9.5, y: 42.5, turn: -24 },
    { sprite: 'toy-train', x: 40, y: 3.4 },
    { sprite: 'thimble', x: 89.5, y: 30 },
    { sprite: 'feather-ball', x: 85, y: 41, turn: 28 },
    { sprite: 'cat-wand', x: 70, y: 50, turn: 7 },
    { sprite: 'button-red', x: 93, y: 23.5 },
    { sprite: 'button-yellow', x: 3.5, y: 12 },
    { sprite: 'button-teal', x: 4.5, y: 50.5 },
    { sprite: 'loop-red', x: 61, y: 4.6 },
    { sprite: 'loop-blue', x: 13.5, y: 20.5 },
    { sprite: 'loop-purple', x: 2.6, y: 33 },
    { sprite: 'loop-green', x: 46, y: 50.6 },
    { sprite: 'loop-red', x: 91.5, y: 36 },
    { sprite: 'loop-yellow', x: 13, y: 52 },
    { sprite: 'loop-blue', x: 66.5, y: 2.4 },
    { sprite: 'loop-purple', x: 94, y: 48.5 },
    { sprite: 'loop-green', x: 20.5, y: 2.8 },
    { sprite: 'bean-red', x: 5, y: 3.5, turn: -40 },
    { sprite: 'bean-green', x: 8.4, y: 5.2, turn: 60 },
    { sprite: 'bean-white', x: 11.2, y: 2.6, turn: 5 },
    { sprite: 'bean-red', x: 52, y: 15.5, turn: 30 },
    { sprite: 'bean-yellow', x: 33.2, y: 16.6, turn: -20 },
    { sprite: 'bean-blue', x: 75, y: 33.5, turn: 70 },
    { sprite: 'bean-green', x: 55, y: 41.5, turn: 15 },
    { sprite: 'bean-pink', x: 69, y: 39.5, turn: -50 },
    { sprite: 'bean-white', x: 45, y: 43.5, turn: 40 },
    { sprite: 'bean-purple', x: 61.5, y: 9.2, turn: -15 },
    { sprite: 'bean-red', x: 64.2, y: 10.6, turn: 75 },
    { sprite: 'bean-yellow', x: 60.6, y: 11.6, turn: 140 },
    { sprite: 'bean-green', x: 63, y: 12.8, turn: 10 },
    { sprite: 'bean-orange', x: 66.4, y: 8.6, turn: -60 },
    { sprite: 'bean-blue', x: 58, y: 9.8, turn: 100 },
    { sprite: 'bean-pink', x: 77, y: 43, turn: 20 },
    { sprite: 'bean-blue', x: 12.5, y: 34, turn: 25 },
    { sprite: 'bean-orange', x: 2.5, y: 38.5, turn: 10 },
    { sprite: 'bean-pink', x: 17.5, y: 50.2, turn: 130 },
    { sprite: 'bean-purple', x: 40.5, y: 52.2, turn: -15 },
    { sprite: 'bean-yellow', x: 72, y: 3.6, turn: 35 },
    { sprite: 'bean-blue', x: 93, y: 52, turn: 25 },
    { sprite: 'bean-yellow', x: 86.5, y: 48.5, turn: 80 },
    { sprite: 'bean-red', x: 82.5, y: 33.5, turn: -25 },
    { sprite: 'bean-white', x: 94.5, y: 29.5, turn: 120 },
  ],
  trail: [
    [97, 51.5],
    [80, 49.3],
    [62, 50.6],
    [44, 49.2],
    [30, 50.4],
    [19, 49],
    [13.6, 40],
    [14.6, 26],
    [16, 16.5],
  ],
};

const tall: TitlePage = {
  cat: { x: 50, y: 5, scale: 1 },
  mouse: { x: 13, y: 24.5, scale: 1.2, turn: 78 },
  card: { x: 4, y: 22, width: 42, height: 48, turn: -1.5 },
  lines: ['Mouse', 'hide-and-', 'seek'],
  type: 7.4,
  things: [
    { sprite: 'yarn-small', x: 42.5, y: 79 },
    { sprite: 'pincushion-mouse', x: 12, y: 10, turn: 18 },
    { sprite: 'thimble', x: 44.5, y: 61 },
    { sprite: 'feather-ball', x: 31.5, y: 12.5, turn: 196 },
    { sprite: 'toy-train-short', x: 17, y: 78 },
    { sprite: 'cat-wand', x: 34, y: 89, turn: 8 },
    { sprite: 'button-red', x: 3, y: 49.5 },
    { sprite: 'button-yellow', x: 47, y: 38 },
    { sprite: 'button-teal', x: 3, y: 3.5 },
    { sprite: 'loop-red', x: 9, y: 73 },
    { sprite: 'loop-blue', x: 28, y: 84 },
    { sprite: 'loop-purple', x: 26, y: 20 },
    { sprite: 'loop-green', x: 47.5, y: 68 },
    { sprite: 'loop-red', x: 4, y: 18.5 },
    { sprite: 'loop-yellow', x: 4, y: 74 },
    { sprite: 'bean-red', x: 35, y: 33, turn: 30 },
    { sprite: 'bean-yellow', x: 40.5, y: 46, turn: -20 },
    { sprite: 'bean-blue', x: 38, y: 65.5, turn: 70 },
    { sprite: 'bean-green', x: 30, y: 25.5, turn: 15 },
    { sprite: 'bean-pink', x: 28, y: 66.5, turn: -50 },
    { sprite: 'bean-orange', x: 21, y: 19, turn: 110 },
    { sprite: 'bean-white', x: 44, y: 34, turn: 40 },
    { sprite: 'bean-purple', x: 33, y: 28, turn: -15 },
    { sprite: 'bean-red', x: 36.5, y: 26.2, turn: 75 },
    { sprite: 'bean-yellow', x: 34.4, y: 24.6, turn: 140 },
    { sprite: 'bean-blue', x: 1.8, y: 53.5, turn: 25 },
    { sprite: 'bean-green', x: 36, y: 73, turn: 60 },
    { sprite: 'bean-orange', x: 47.5, y: 47, turn: 5 },
    { sprite: 'bean-pink', x: 2.5, y: 28, turn: 100 },
    { sprite: 'bean-white', x: 20, y: 3.5, turn: -30 },
    { sprite: 'bean-red', x: 2.5, y: 87, turn: -40 },
  ],
  trail: [
    [52, 79],
    [38, 76.2],
    [24, 77.6],
    [13, 74.6],
    [3.2, 71.5],
    [1.8, 52],
    [2.4, 30],
    [6, 21],
    [11, 19.5],
  ],
};

/**
 * The first screen, laid out like the cover of a picture book: a card with the game's name lies on the floor, sweets
 * and toys are scattered over it, the cat reaches in from a corner, and the mouse hides under the card's edge, at
 * the end of its own footprints. Lengths are scene units (centimetres); the cat's own points were measured on the
 * model, as the camera sees them.
 */
export const opening = {
  /** The title page on the wide stage and on the tall one. */
  wide,
  tall,
  cat: {
    /** From the cat's own point on the floor: the floor under the shoulder of the leg it reaches with. */
    shoulder: { x: -1.25, y: 5.35 },
    leg: {
      frames: LEG_FRAMES,
      /** The swing of the first picture and the degrees between two, clockwise as seen from above. */
      first: -36,
      step: 6,
      /** The point every picture turns round: the shoulder, at the height of the paw. */
      pivot: { x: -1.27, y: 5.45 },
      /** The way the leg points on the floor as modelled, in degrees clockwise from "to the right". */
      heading: 160,
      /** How far it may swing from there, and where it rests. */
      swing: { min: -30, max: 56, rest: 14 },
    },
  },
};
