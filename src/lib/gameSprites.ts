import { sprites, type SpriteName } from '@/content/game/sprites';
import { isSmallScreen } from './env';

// The rendered pictures are WebP; the floor is a drawing.
const files = import.meta.glob<string>('../assets/game/*.{webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** The first of the files that is there. */
function fileUrl(...names: string[]): string {
  const url = names.map((name) => files[`../assets/game/${name}`]).find(Boolean);
  if (!url) throw new Error(`Unknown game picture: ${names.join(', ')}`);
  return url;
}

/** The URL of a picture; for a small screen its lighter `.small` variant, where there is one. */
export const spriteUrl = (name: SpriteName, small = isSmallScreen) =>
  fileUrl(...(small ? [`${name}.small.webp`] : []), `${name}.webp`, `${name}.svg`);
/** The shadow of a thing that can leave the floor, a picture of its own. */
export const shadowUrl = (name: string) => fileUrl(`${name}.shadow.webp`);

export const spriteSize = (name: SpriteName) => sprites[name];

interface Part {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Where a part of a picture, given in shares of it, lies on the stage when the picture is laid from the stage's corner. */
export function stageSpot(name: SpriteName, { x, y, width, height }: Part): Part {
  const size = spriteSize(name);
  return {
    x: (x - size.originX) * size.width,
    y: (y - size.originY) * size.height,
    width: width * size.width,
    height: height * size.height,
  };
}

/** The other way round: which part of a picture lies on that spot of the stage. */
export function shareOf(name: SpriteName, { x, y, width, height }: Part): Part {
  const size = spriteSize(name);
  return {
    x: x / size.width + size.originX,
    y: y / size.height + size.originY,
    width: width / size.width,
    height: height / size.height,
  };
}

/** The pictures, ready to be drawn; one that has failed is undefined. */
export const decodePictures = (urls: string[]) =>
  Promise.all(
    urls.map(async (url) => {
      const image = new Image();
      image.src = url;
      return image.decode().then(
        () => image,
        () => undefined,
      );
    }),
  );

/** Resolves once every picture can be drawn (or has failed: the game is still playable without one). */
export const loadPictures = (urls: string[]): Promise<void> =>
  decodePictures([...new Set(urls)]).then(() => undefined);
