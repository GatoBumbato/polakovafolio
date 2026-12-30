import { Caption } from '@/components/media/Caption';
import { PixelImage } from '@/components/media/PixelImage';
import type { FigurePart } from '@/content/types';

/** A picture beside the text, no wider than it was taken. */
export function CaseFigure({ src, ratio, alt, caption, width }: FigurePart) {
  return (
    <figure>
      <div style={{ maxWidth: width }}>
        <PixelImage src={src} ratio={ratio} alt={alt} />
      </div>
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}
