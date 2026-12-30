import type { ReactNode } from 'react';
import type { MediaPath } from '@/content/types';
import { cx } from '@/lib/cx';
import { isPrerender } from '@/lib/env';
import { usePixelReveal, type RevealTrigger } from '@/hooks/usePixelReveal';
import './PixelImage.scss';

export type { RevealTrigger };

interface PixelImageProps {
  src: MediaPath;
  /** CSS aspect ratio of the box; omit when the box is sized by its parent. */
  ratio?: string;
  alt?: string;
  trigger?: RevealTrigger;
  /** Starts finished, for a picture that is already sharp on screen. */
  revealed?: boolean;
  onReveal?: () => void;
  /** Hidden from assistive technology: decorative, or described elsewhere. */
  decorative?: boolean;
  as?: 'div' | 'span';
  className?: string;
  children?: ReactNode;
}

/** A picture that arrives in big pixels and sharpens in Fibonacci steps, then is swapped for the real image. */
export function PixelImage({
  src,
  ratio,
  alt,
  trigger = 'view',
  revealed = false,
  onReveal,
  decorative = false,
  as: Box = 'div',
  className,
  children,
}: PixelImageProps) {
  const { boxRef, canvasRef, done, sharp } = usePixelReveal({ src, trigger, revealed, onReveal });

  return (
    <Box
      ref={boxRef}
      className={cx('pixel-image', done && 'is-revealed', className)}
      style={ratio ? { aspectRatio: ratio } : undefined}
      aria-hidden={decorative || undefined}
    >
      {!isPrerender && (
        <canvas
          ref={canvasRef}
          className="pixel-image__canvas"
          role={alt ? 'img' : undefined}
          aria-label={alt}
        />
      )}
      {done && (
        <img
          className="pixel-image__img"
          src={sharp}
          alt={alt ?? ''}
          decoding="async"
          loading={isPrerender ? 'lazy' : undefined}
        />
      )}
      {children}
    </Box>
  );
}
