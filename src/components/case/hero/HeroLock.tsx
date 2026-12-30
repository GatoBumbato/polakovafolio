import { Arrow } from '@/components/ui/Arrow';
import { isPrerender, prefersReducedMotion } from '@/lib/env';
import { CODE_FIELD_ID } from '@/lib/lockedCase';
import './HeroLock.scss';
import './PillButton.scss';

/**
 * On the picture of a case under NDA: a lock, what the case is, and the pill that leads down to the access code.
 * The whole picture is the button, as on the other cases.
 */
export function HeroLock() {
  const toCode = () => {
    const field = document.getElementById(CODE_FIELD_ID);
    field?.scrollIntoView({ block: 'center', behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    field?.focus({ preventScroll: true });
  };

  const notice = (
    <span className="hero-lock__notice">
      <svg className="hero-lock__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7.5 10.5v-3a4.5 4.5 0 0 1 9 0v3" />
        <rect x="4.7" y="10.5" width="14.6" height="10" />
        <rect className="hero-lock__keyhole" x="11.2" y="14" width="1.6" height="3" />
      </svg>
      <span className="text-heading">
        Confidential. <span className="muted">Under NDA.</span>
      </span>
    </span>
  );

  // Only a script can take the code, so without one there is nothing to press.
  if (isPrerender) return <div className="pill-button hero-lock">{notice}</div>;
  return (
    <button type="button" className="pill-button hero-lock" onClick={toCode}>
      {notice}
      <span className="pill-button__pill">
        Enter the access code <Arrow />
      </span>
    </button>
  );
}
