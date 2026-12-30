import { useState, type CSSProperties, type PointerEvent } from 'react';
import type { Comparison } from '@/content/types';
import { mediaUrl } from '@/lib/media';
import './CompareSlider.scss';

const START = 50;
const KEYBOARD_STEP = 5;

/**
 * Two pictures of the same place lying on each other, before and after a change. The line between them follows the
 * pointer while it is held, or the arrow keys.
 */
export function CompareSlider({ before, after, label }: Comparison) {
  const [at, setAt] = useState(START);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    setAt(Math.min(100, Math.max(0, ((event.clientX - left) / width) * 100)));
  };
  const grab = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    follow(event);
  };
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event);
  };

  return (
    <div
      className="compare"
      style={{ '--at': `${at}%` } as CSSProperties}
      onPointerDown={grab}
      onPointerMove={drag}
    >
      <div className="compare__side">
        <img src={mediaUrl(after)} alt="" draggable={false} />
        <span className="compare__name">After</span>
      </div>
      <div className="compare__side compare__side--before">
        <img src={mediaUrl(before)} alt="" draggable={false} />
        <span className="compare__name">Before</span>
      </div>
      <input
        type="range"
        className="compare__range"
        min={0}
        max={100}
        step={KEYBOARD_STEP}
        value={at}
        aria-label={label}
        aria-valuetext={`${Math.round(at)}% before, ${100 - Math.round(at)}% after`}
        onChange={(event) => setAt(Number(event.target.value))}
      />
      <span className="compare__line" aria-hidden="true" />
    </div>
  );
}
