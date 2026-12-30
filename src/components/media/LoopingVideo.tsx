import type { Ref } from 'react';
import type { MediaPath } from '@/content/types';
import { isPrerender } from '@/lib/env';
import { mediaUrl } from '@/lib/media';

interface LoopingVideoProps {
  videoRef: Ref<HTMLVideoElement>;
  src: MediaPath;
  poster: MediaPath;
  /** Describes the clip; without one it is decorative. */
  label?: string;
  className?: string;
}

/** A muted loop, controlled by useLoopingVideo. Where no script can play it, its still stands in with the description. */
export function LoopingVideo({ videoRef, src, poster, label, className }: LoopingVideoProps) {
  if (isPrerender) {
    return <img className={className} src={mediaUrl(poster)} alt={label ?? ''} loading="lazy" />;
  }
  return (
    <video
      ref={videoRef}
      className={className}
      src={mediaUrl(src)}
      poster={mediaUrl(poster)}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
