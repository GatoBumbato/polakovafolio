/** Columns of each stage of the reveal (Fibonacci), and how long each stage holds, in ms. */
export const STAGES = [5, 8, 13, 21, 34, 55, 89] as const;
export const HOLDS = [260, 100, 100, 100, 100, 100, 100] as const;

const MAX_DPR = 2;

/** Sizes the canvas to its box in device pixels. Returns false while the box has no size (e.g. a hidden page). */
export function fitCanvas(canvas: HTMLCanvasElement, box: Element): boolean {
  const rect = box.getBoundingClientRect();
  if (!rect.width) return false;
  const dpr = Math.min(devicePixelRatio || 1, MAX_DPR);
  const width = Math.max(1, Math.round(rect.width * dpr));
  const height = Math.max(1, Math.round(rect.height * dpr));
  // Only resize when needed: resizing clears what is drawn, and a primed stage should stay until the next one.
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  return true;
}

/** Draws the image cropped like object-fit: cover, scaled down to `columns` and back up without smoothing. */
export function drawStage(canvas: HTMLCanvasElement, image: HTMLImageElement, columns: number) {
  const { width, height } = canvas;
  const cols = Math.max(1, Math.round(columns));
  const rows = Math.max(1, Math.round((columns * height) / width));

  let sx = 0;
  let sy = 0;
  let sw = image.width;
  let sh = image.height;
  if (image.width / image.height > width / height) {
    sw = image.height * (width / height);
    sx = (image.width - sw) / 2;
  } else {
    sh = image.width / (width / height);
    sy = (image.height - sh) / 2;
  }

  const small = document.createElement('canvas');
  small.width = cols;
  small.height = rows;
  small.getContext('2d')?.drawImage(image, sx, sy, sw, sh, 0, 0, cols, rows);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(small, 0, 0, cols, rows, 0, 0, width, height);
}

export function loadImage(src: string): HTMLImageElement {
  const image = new Image();
  image.decoding = 'async';
  image.src = src;
  return image;
}

export const isLoaded = (image: HTMLImageElement) => image.complete && image.naturalWidth > 0;

/** Runs `then` once the image is there; at once when it already is. A file that fails to load does not hold it back. */
export function whenLoaded(image: HTMLImageElement, then: () => void) {
  if (image.complete) return then();
  image.addEventListener('load', then, { once: true });
  image.addEventListener('error', then, { once: true });
}
