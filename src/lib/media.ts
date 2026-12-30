import type { MediaPath } from '@/content/types';
import { isSmallScreen } from './env';

const ROOT = '../assets/projects/';

const files = import.meta.glob<string>(['../assets/projects/**/*.{webp,mp4}', '!**/*.preview.webp'], {
  eager: true,
  query: '?url',
  import: 'default',
});

/** 16 px wide previews, inlined into the bundle so a picture's box is never empty while the file loads. */
const previews = import.meta.glob<string>('../assets/projects/**/*.preview.webp', {
  eager: true,
  query: '?inline',
  import: 'default',
});

/**
 * A picture with hairlines can have a vector twin beside it (name.svg): its lines stay one pixel wide at any size,
 * where a scaled picture would draw some of them heavier than others.
 */
const vectors = import.meta.glob<string>('../assets/projects/**/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

const isUrl = (path: string) => /^(blob|data|https?):/.test(path);

/** The URL of a project's picture or clip; on a small screen its `.small` variant when there is one. */
export function mediaUrl(path: MediaPath): string {
  if (isUrl(path)) return path;
  const small = isSmallScreen ? files[ROOT + path.replace(/\.(webp|mp4)$/, '.small.$1')] : undefined;
  const url = small ?? files[ROOT + path];
  if (!url) throw new Error(`Unknown media file: ${path}`);
  return url;
}

/** The file shown once a picture is revealed: its vector twin when there is one. The reveal itself runs on the picture. */
export function sharpUrl(path: MediaPath): string {
  if (isUrl(path)) return path;
  return vectors[ROOT + path.replace(/\.webp$/, '.svg')] ?? mediaUrl(path);
}

export function previewUrl(path: MediaPath): string | undefined {
  return isUrl(path) ? undefined : previews[ROOT + path.replace(/\.webp$/, '.preview.webp')];
}
