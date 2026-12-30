import { cx } from '@/lib/cx';
import { isPrerender } from '@/lib/env';
import './VideoToggle.scss';

interface VideoToggleProps {
  playing: boolean;
  onToggle: () => void;
  className?: string;
}

/** Plays and pauses a clip: a plain word next to it, so it never covers the picture. */
export function VideoToggle({ playing, onToggle, className }: VideoToggleProps) {
  if (isPrerender) return null;
  const action = playing ? 'Pause' : 'Play';
  return (
    <button
      type="button"
      className={cx('video-toggle', className)}
      aria-pressed={!playing}
      aria-label={`${action} video`}
      onClick={onToggle}
    >
      {action}
    </button>
  );
}
