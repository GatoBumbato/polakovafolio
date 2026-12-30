import { Caption } from '@/components/media/Caption';
import { LoopingVideo } from '@/components/media/LoopingVideo';
import { VideoToggle } from '@/components/media/VideoToggle';
import type { ReelBlock as ReelBlockData } from '@/content/types';
import { useLoopingVideo } from '@/hooks/useLoopingVideo';
import './ReelBlock.scss';

/** A walk-through recorded in the browser. */
export function ReelBlock({ src, poster, ratio, label, caption }: ReelBlockData) {
  const { ref, playing, toggle } = useLoopingVideo();
  return (
    <figure className="case-reel">
      <div className="case-reel__frame" style={{ aspectRatio: ratio }}>
        <LoopingVideo videoRef={ref} src={src} poster={poster} label={label} />
      </div>
      <Caption action={<VideoToggle playing={playing} onToggle={toggle} />}>{caption}</Caption>
    </figure>
  );
}
