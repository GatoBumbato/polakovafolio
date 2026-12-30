import type { Ref } from 'react';
import type { Project } from '@/content/types';
import { fileUrl } from '@/lib/address';
import { isPrerender } from '@/lib/env';
import './PillButton.scss';

interface TryButtonProps {
  project: Project;
  /** Beside the button to the live website the word "live" would say something else. */
  besideSite?: boolean;
  onClick: () => void;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Opens the prototype: over the picture on a desktop, over the whole screen on a phone; without scripts, as a page of
 * its own.
 */
export function TryButton({ project, besideSite = false, onClick, ref }: TryButtonProps) {
  const label = (
    <>
      <span className="pill-button__pill">{besideSite ? 'Try the prototype' : 'Try the live prototype'}</span>
      <span className="sr-only">: {project.title}</span>
    </>
  );

  if (isPrerender && project.prototype) {
    return (
      <a className="pill-button" href={fileUrl(project.prototype.src)}>
        {label}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" className="pill-button" onClick={onClick}>
      {label}
    </button>
  );
}
