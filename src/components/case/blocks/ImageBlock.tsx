import { Caption } from '@/components/media/Caption';
import { PixelImage } from '@/components/media/PixelImage';
import type { ImageBlock as ImageBlockData } from '@/content/types';

export function ImageBlock({ src, ratio, alt, caption }: ImageBlockData) {
  return (
    <figure>
      <PixelImage src={src} ratio={ratio} alt={alt} />
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}
