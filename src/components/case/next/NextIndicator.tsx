import type { Ref } from 'react';
import { Arrow } from '@/components/ui/Arrow';
import { ScrambleText } from '@/components/ui/ScrambleText';
import './NextIndicator.scss';

/** "Next project" and a bar that fills from the moment it scrolls into view to the end of the runway. */
export function NextIndicator({ trackRef }: { trackRef?: Ref<HTMLElement> }) {
  return (
    <div className="next-indicator" aria-hidden="true">
      <span className="next-indicator__label">
        <ScrambleText as="span">Next project</ScrambleText> <Arrow className="next-indicator__arrow" />
      </span>
      <span className="next-indicator__bar">
        <span className="next-indicator__hint">Scroll down</span>
        <span className="next-indicator__track">
          <i ref={trackRef} />
        </span>
      </span>
    </div>
  );
}
