import type { Layout, Level } from './types';

// Rendered and measured by script. Each hiding place is one picture of a 3D scene on a see-through floor; the mouse is a
// second picture, cut away wherever something stands in front of it, and its spot lies over the part that shows.

const sewingWide: Layout = {
  width: 96,
  height: 54,
  scene: 'sewing-wide',
  mouse: {
    sprite: 'mouse-sewing-wide',
    x: 31.44,
    y: 29.77,
    spot: { x: 29.9, y: 28.71, radius: 4.2 },
  },
};

const sewingTall: Layout = {
  width: 50,
  height: 93,
  scene: 'sewing-tall',
  mouse: {
    sprite: 'mouse-sewing-tall',
    x: 30.94,
    y: 51.27,
    spot: { x: 28.9, y: 50.05, radius: 4.2 },
  },
};

const kitchenWide: Layout = {
  width: 96,
  height: 54,
  scene: 'kitchen-wide',
  mouse: {
    sprite: 'mouse-kitchen-wide',
    x: 78.2,
    y: 42.9,
    spot: { x: 80.77, y: 42.84, radius: 4.2 },
  },
};

const kitchenTall: Layout = {
  width: 50,
  height: 93,
  scene: 'kitchen-tall',
  mouse: {
    sprite: 'mouse-kitchen-tall',
    x: 17.92,
    y: 73.9,
    spot: { x: 15.29, y: 72.77, radius: 4.2 },
  },
};

const hallWide: Layout = {
  width: 96,
  height: 54,
  scene: 'hall-wide',
  mouse: {
    sprite: 'mouse-hall-wide',
    x: 38.7,
    y: 15.8,
    spot: { x: 35.49, y: 15.62, radius: 4.2 },
  },
};

const hallTall: Layout = {
  width: 50,
  height: 93,
  scene: 'hall-tall',
  mouse: {
    sprite: 'mouse-hall-tall',
    x: 29.7,
    y: 33.8,
    spot: { x: 27.07, y: 33.59, radius: 4.2 },
  },
};

/** The hiding places, in the order they are played. */
export const levels: Level[] = [
  { id: 'sewing', name: 'The sewing drawer', wide: sewingWide, tall: sewingTall },
  { id: 'kitchen', name: 'The kitchen', wide: kitchenWide, tall: kitchenTall },
  { id: 'hall', name: 'The hall', wide: hallWide, tall: hallTall },
];
