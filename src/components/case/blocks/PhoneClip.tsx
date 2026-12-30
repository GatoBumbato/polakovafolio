import { Device } from '@/components/media/Device';
import { LoopingVideo } from '@/components/media/LoopingVideo';
import { PixelImage } from '@/components/media/PixelImage';
import { VideoToggle } from '@/components/media/VideoToggle';
import type { Clip } from '@/content/types';
import { useLoopingVideo } from '@/hooks/useLoopingVideo';
import './PhoneClip.scss';

/** A clip playing in the phone frame; its still is revealed first and then gives way to it. */
export function PhoneClip({ video, poster, still, label }: Clip) {
  const { ref, playing, toggle, restart } = useLoopingVideo();
  return (
    <figure className="phone-clip">
      <Device screen={<LoopingVideo videoRef={ref} src={video} poster={poster} label={label} />}>
        <PixelImage as="span" src={still} decorative onReveal={restart} />
      </Device>
      <VideoToggle playing={playing} onToggle={toggle} className="phone-clip__toggle" />
    </figure>
  );
}
