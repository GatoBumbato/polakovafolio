import { Caption } from '@/components/media/Caption';
import { PixelImage } from '@/components/media/PixelImage';
import type { ImagePairBlock as ImagePairBlockData } from '@/content/types';
import './ImagePairBlock.scss';

/** Two pictures side by side; stacked on a phone. */
export function ImagePairBlock({ first, second }: ImagePairBlockData) {
  return (
    <div className="case-pair">
      {[first, second].map((picture) => (
        <figure key={picture.src} className="case-pair__item">
          <PixelImage src={picture.src} ratio={picture.ratio} alt={picture.alt} />
          {picture.caption && <Caption>{picture.caption}</Caption>}
        </figure>
      ))}
    </div>
  );
}
