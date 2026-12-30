/**
 * Writes the lighter variants of the project media in src/assets/projects:
 *
 *   name.preview.webp  16 px wide, inlined into the bundle as the first stage of the pixel reveal
 *   name.small.webp    for phone-sized screens: framed phone shots 780 px wide, other pictures 1280 px wide
 *   name.small.mp4     for phone-sized screens: landscape clips 1280 px wide (portrait clips are already phone-sized)
 *
 * A variant is only written when it is missing or older than its source; --force rewrites them all.
 * A project name limits the run to that project's folder, e.g. `npm run media -- lusq`.
 * Pictures need nothing beyond the dev dependencies; clips need ffmpeg and ffprobe on the PATH.
 *
 *   npm run media
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import sharp from 'sharp';

const ROOT = new URL('../src/assets/projects/', import.meta.url).pathname;
const FORCE = process.argv.includes('--force');
const PROJECT = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
const VARIANT = /\.(small|preview)\.(webp|mp4)$/;

const PHONE_WIDTH = 780;
const WIDE_WIDTH = 1280;
const PREVIEW_WIDTH = 16;
/** Not worth a variant when the original is barely larger. */
const MARGIN = 1.15;
/** Transparent phone shots are previewed over the page's background. */
const PREVIEW_BACKGROUND = { r: 22, g: 22, b: 24 };

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  );

const isStale = (source, output) =>
  FORCE || !existsSync(output) || statSync(output).mtimeMs < statSync(source).mtimeMs;

const videoSize = (path) =>
  execFileSync('ffprobe', [
    '-v',
    'error',
    '-select_streams',
    'v:0',
    '-show_entries',
    'stream=width,height',
    '-of',
    'csv=p=0',
    path,
  ])
    .toString()
    .trim()
    .split(',')
    .map(Number);

async function picture(path) {
  const image = sharp(path);
  const { width, height, hasAlpha } = await image.metadata();
  const isPoster = existsSync(path.replace(/\.webp$/, '.mp4'));
  const portrait = height > width;
  // A phone clip's poster is already phone-sized.
  const target = isPoster && portrait ? Infinity : hasAlpha && portrait ? PHONE_WIDTH : WIDE_WIDTH;

  const small = path.replace(/\.webp$/, '.small.webp');
  if (width > target * MARGIN && isStale(path, small)) {
    await sharp(path)
      .resize({ width: target, kernel: 'lanczos3' })
      .webp({ quality: hasAlpha ? 86 : 80, effort: 6 })
      .toFile(small);
    console.log('small  ', relative(ROOT, small));
  }

  const preview = path.replace(/\.webp$/, '.preview.webp');
  if (isStale(path, preview)) {
    await sharp(path)
      .flatten({ background: PREVIEW_BACKGROUND })
      .resize({ width: PREVIEW_WIDTH, kernel: 'lanczos3' })
      .webp({ quality: 45, effort: 6 })
      .toFile(preview);
    console.log('preview', relative(ROOT, preview));
  }
}

function clip(path) {
  const [width, height] = videoSize(path);
  if (height > width) return;
  const small = path.replace(/\.mp4$/, '.small.mp4');
  if (!isStale(path, small)) return;
  const scaledHeight = Math.round((height * WIDE_WIDTH) / width / 2) * 2;
  execFileSync('ffmpeg', [
    '-y',
    '-loglevel',
    'error',
    '-i',
    path,
    '-vf',
    `scale=${WIDE_WIDTH}:${scaledHeight}:flags=lanczos`,
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-crf',
    '22',
    '-pix_fmt',
    'yuv420p',
    '-movflags',
    '+faststart',
    '-an',
    small,
  ]);
  console.log('small  ', relative(ROOT, small));
}

for (const path of files(PROJECT ? join(ROOT, PROJECT) : ROOT)) {
  if (VARIANT.test(path)) continue;
  if (path.endsWith('.webp')) await picture(path);
  else if (path.endsWith('.mp4')) clip(path);
}
