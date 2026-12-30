import type { SpriteName } from './sprites';

/** A thing on the title page. Its picture leaves the shadow out; that is a second picture in the same frame. */
export interface ToyKind {
  /** The name of its shadow; things that differ in colour only share one. */
  shadow: string;
  /** For a flat thing: how far its shadow lies from it, in scene units, right and down. */
  cast: readonly [number, number];
}

/** The things scattered over the title page. Measured on their pictures by script; do not edit by hand. */
export const toys = {
  'bean-blue': {
    shadow: 'bean',
    cast: [0.6, 0.4],
  },
  'bean-green': {
    shadow: 'bean',
    cast: [0.6, 0.4],
  },
  'bean-orange': {
    shadow: 'bean',
    cast: [0.6, 0.4],
  },
  'bean-pink': {
    shadow: 'bean',
    cast: [0.6, 0.4],
  },
  'bean-purple': {
    shadow: 'bean',
    cast: [0.6, 0.4],
  },
  'bean-red': {
    shadow: 'bean',
    cast: [0.6, 0.4],
  },
  'bean-white': {
    shadow: 'bean',
    cast: [0.6, 0.37],
  },
  'bean-yellow': {
    shadow: 'bean',
    cast: [0.6, 0.37],
  },
  'button-red': {
    shadow: 'button-red',
    cast: [0.33, 0.2],
  },
  'button-teal': {
    shadow: 'button-teal',
    cast: [0.33, 0.2],
  },
  'button-yellow': {
    shadow: 'button-yellow',
    cast: [0.33, 0.2],
  },
  'cat-wand': {
    shadow: 'cat-wand',
    cast: [0, 0],
  },
  'cheese-bitten': {
    shadow: 'cheese-bitten',
    cast: [0, 0],
  },
  'feather-ball': {
    shadow: 'feather-ball',
    cast: [0, 0],
  },
  'loop-blue': {
    shadow: 'loop',
    cast: [0.3, 0.2],
  },
  'loop-green': {
    shadow: 'loop',
    cast: [0.3, 0.2],
  },
  'loop-purple': {
    shadow: 'loop',
    cast: [0.3, 0.17],
  },
  'loop-red': {
    shadow: 'loop',
    cast: [0.3, 0.17],
  },
  'loop-yellow': {
    shadow: 'loop',
    cast: [0.3, 0.17],
  },
  'pincushion-mouse': {
    shadow: 'pincushion-mouse',
    cast: [0, 0],
  },
  thimble: {
    shadow: 'thimble',
    cast: [0, 0],
  },
  'toy-train': {
    shadow: 'toy-train',
    cast: [0, 0],
  },
  'toy-train-short': {
    shadow: 'toy-train-short',
    cast: [0, 0],
  },
  'yarn-small': {
    shadow: 'yarn-small',
    cast: [0, 0],
  },
} as const satisfies Partial<Record<SpriteName, ToyKind>>;

export type ToyName = keyof typeof toys;
