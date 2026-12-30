import { DEVICE_RATIO } from '@/components/media/Device';
import { PixelImage } from '@/components/media/PixelImage';
import type { PhonesBlock as PhonesBlockData } from '@/content/types';
import { PhoneClip } from './PhoneClip';
import './PhonesBlock.scss';

/** Three phones in a row: screenshots taken in the phone frame, or a clip playing in it. */
export function PhonesBlock({ items }: PhonesBlockData) {
  return (
    <div className="case-phones">
      {items.map((item) => {
        if (typeof item !== 'string' && 'video' in item) return <PhoneClip key={item.video} {...item} />;
        const { src, alt } = typeof item === 'string' ? { src: item, alt: 'The website on a phone' } : item;
        return <PixelImage key={src} src={src} ratio={DEVICE_RATIO} alt={alt} />;
      })}
    </div>
  );
}
