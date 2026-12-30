import { useCallback, useEffect, useRef, useState } from 'react';
import { useBooted } from '@/app/boot';
import type { MediaPath } from '@/content/types';
import { isPrerender, prefersReducedMotion } from '@/lib/env';
import { mediaUrl, previewUrl, sharpUrl } from '@/lib/media';
import { onceInView } from '@/lib/observe';
import { drawStage, fitCanvas, HOLDS, isLoaded, loadImage, STAGES, whenLoaded } from '@/lib/pixelReveal';

/**
 * When the reveal starts: in view (a quarter of the box), a teaser at the foot of a page (any part above its bottom
 * 40 px), or at once (a page's opening picture, however little of it is in view).
 */
export type RevealTrigger = 'view' | 'teaser' | 'now';

const TRIGGERS = {
  view: { threshold: 0.25 },
  teaser: { rootMargin: '0px 0px -40px 0px' },
};
/** The file is asked for while the box is still a screen and a half away. */
const PRELOAD = { rootMargin: '150% 0px' };

interface PixelRevealOptions {
  src: MediaPath;
  trigger: RevealTrigger;
  revealed: boolean;
  onReveal?: () => void;
}

/** Loads a picture and draws it on the canvas in ever finer pixels; `done` once the real image can take over. */
export function usePixelReveal({ src, trigger, revealed, onReveal }: PixelRevealOptions) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement | null>(null);
  const sharpImage = useRef<HTMLImageElement | null>(null);
  const started = useRef(revealed);
  // Where no script draws the reveal, the picture is simply there.
  const [done, setDone] = useState(revealed || isPrerender);
  // A page's opening picture waits for the loader; the others start whenever they are seen.
  const booted = useBooted();
  const waiting = trigger === 'now' && !booted;

  const url = mediaUrl(src);
  const sharp = sharpUrl(src);
  const preview = previewUrl(src);
  // The file shown at the end is asked for together with the one the reveal is drawn from; usually they are the same file.
  const getImage = useCallback(() => {
    sharpImage.current ??= loadImage(sharp);
    return (image.current ??= loadImage(url));
  }, [url, sharp]);

  const onRevealRef = useRef(onReveal);
  useEffect(() => {
    onRevealRef.current = onReveal;
  });

  // The coarsest stage, from the inline preview, as soon as the box has a size: a box is never empty.
  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas || !preview || trigger === 'now' || prefersReducedMotion || started.current) return;
    const resize = new ResizeObserver(() => {
      if (started.current || !fitCanvas(canvas, box)) return;
      resize.disconnect();
      const tiny = loadImage(preview);
      tiny.onload = () => {
        if (!started.current) drawStage(canvas, tiny, STAGES[0]);
      };
    });
    resize.observe(box);
    return () => resize.disconnect();
  }, [preview, trigger]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || done) return;
    return onceInView(box, PRELOAD, getImage);
  }, [done, getImage]);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas || started.current || waiting) return;

    const timers: number[] = [];
    let cancelled = false;
    const finish = () => {
      setDone(true);
      onRevealRef.current?.();
    };

    const reveal = () => {
      started.current = true;
      fitCanvas(canvas, box);
      const full = getImage();
      let begun = false;

      // Until the file is here, the box shows the first stage drawn from the preview.
      if (preview && !prefersReducedMotion && !isLoaded(full)) {
        const tiny = loadImage(preview);
        tiny.onload = () => {
          if (!begun && !cancelled) drawStage(canvas, tiny, STAGES[0]);
        };
      }

      const run = () => {
        if (cancelled) return;
        begun = true;
        if (prefersReducedMotion) return finish();
        let stage = 0;
        drawStage(canvas, full, STAGES[0]);
        const next = () => {
          if (cancelled) return;
          stage += 1;
          const columns = STAGES[stage];
          if (columns === undefined || columns >= canvas.width) {
            return sharpImage.current ? whenLoaded(sharpImage.current, finish) : finish();
          }
          drawStage(canvas, full, columns);
          timers.push(window.setTimeout(next, HOLDS[stage]));
        };
        timers.push(window.setTimeout(next, HOLDS[0]));
      };

      if (isLoaded(full)) run();
      else full.addEventListener('load', run, { once: true });
    };

    const stop = trigger === 'now' ? undefined : onceInView(box, TRIGGERS[trigger], reveal);
    if (trigger === 'now') reveal();

    return () => {
      cancelled = true;
      stop?.();
      timers.forEach(clearTimeout);
    };
  }, [trigger, waiting, preview, getImage]);

  return { boxRef, canvasRef, done, sharp };
}
