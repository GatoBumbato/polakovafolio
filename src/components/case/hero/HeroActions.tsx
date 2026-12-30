import type { Ref } from 'react';
import type { Project } from '@/content/types';
import { HeroLock } from './HeroLock';
import { SiteButton } from './SiteButton';
import { TryButton } from './TryButton';
import './PillButton.scss';

interface HeroActionsProps {
  project: Project;
  onTry: () => void;
  tryRef?: Ref<HTMLButtonElement>;
}

/**
 * What the hero picture offers: the live website, the prototype, or both side by side (the website first); on a case
 * under NDA, the way to its access code.
 */
export function HeroActions({ project, onTry, tryRef }: HeroActionsProps) {
  if (project.locked) return <HeroLock />;
  if (!project.prototype) return project.site ? <SiteButton project={project} /> : null;
  if (!project.site) return <TryButton ref={tryRef} project={project} onClick={onTry} />;
  return (
    <div className="prototype-actions">
      <SiteButton project={project} />
      <TryButton ref={tryRef} project={project} besideSite onClick={onTry} />
    </div>
  );
}
