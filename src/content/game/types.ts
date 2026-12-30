import type { SpriteName } from './sprites';

/** Where the mouse hides in a scene. Positions are in scene units from the scene's top-left corner. */
export interface Hideout {
  /** The mouse as it lies in its hiding place, cut away wherever something stands in front of it. */
  sprite: SpriteName;
  /** The point of the floor the mouse lies on, and bolts from once it is found. */
  x: number;
  y: number;
  /** The part that peeks out, where a click or a tap finds the mouse. */
  spot: { x: number; y: number; radius: number };
}

/** One arrangement of a hiding place, drawn to fit a window of roughly its own proportions. */
export interface Layout {
  width: number;
  height: number;
  /** Everything in it but the mouse: one picture of the 3D scene on a see-through floor, laid from the scene's corner. */
  scene: SpriteName;
  mouse: Hideout;
}

export interface Level {
  id: string;
  /** Shown with the question, e.g. "The sewing drawer". */
  name: string;
  /** For a window wider than it is tall, and for a phone held upright. */
  wide: Layout;
  tall: Layout;
}
