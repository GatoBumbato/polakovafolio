import { Arrow } from '@/components/ui/Arrow';
import type { Project } from '@/content/types';
import './PillButton.scss';

/** The red button on the hero picture that opens the live website in a new tab. */
export function SiteButton({ project }: { project: Project }) {
  return (
    <a className="pill-button" href={project.site} target="_blank" rel="noopener">
      <span className="pill-button__pill">
        Visit the live website <Arrow />
      </span>
      <span className="sr-only">: {project.title} (opens in a new tab)</span>
    </a>
  );
}
