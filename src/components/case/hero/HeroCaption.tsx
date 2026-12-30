import { Caption } from '@/components/media/Caption';
import { Arrow } from '@/components/ui/Arrow';
import type { Project } from '@/content/types';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { fileUrl } from '@/lib/address';
import { DESKTOP_QUERY } from '@/lib/env';

function liveLabel(project: Project, desktop: boolean): string | null {
  if (project.site) return 'Visit the live website';
  if (project.prototype) return desktop ? 'Open it full screen' : 'Open in a new tab';
  return null;
}

/** The line under the hero picture: what the project is, and a link to it live. In a teaser the link is inert. */
export function HeroCaption({ project, teaser = false }: { project: Project; teaser?: boolean }) {
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const label = liveLabel(project, desktop);
  const live = project.site ?? (project.prototype && fileUrl(project.prototype.src));

  const link =
    label &&
    (teaser ? (
      <span className="case-hero__live-link" aria-hidden="true">
        {label} <Arrow />
      </span>
    ) : (
      <a className="case-hero__live-link" href={live} target="_blank" rel="noopener">
        {label} <Arrow />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ));

  return (
    <Caption as="div" action={link}>
      {project.category} · {project.location}
    </Caption>
  );
}
