import type { Ref } from 'react';
import type { Arrival } from '@/app/navigation';
import { PixelImage } from '@/components/media/PixelImage';
import type { Project } from '@/content/types';
import { CaseHead } from './CaseHead';
import { HeroCaption } from './HeroCaption';
import { HeroMedia } from './HeroMedia';
import { NextIndicator } from '@/components/case/next/NextIndicator';
import './CaseHero.scss';

interface CaseHeroProps {
  project: Project;
  /** The same hero, shown as the next-project teaser at the foot of the previous case. */
  teaser?: boolean;
  /** Set when the page was opened in place from its teaser. */
  arrival?: Arrival | null;
  trackRef?: Ref<HTMLElement>;
  onReveal?: () => void;
}

/** The case's name and facts, then the opening picture. */
export function CaseHero({ project, teaser = false, arrival = null, trackRef, onReveal }: CaseHeroProps) {
  return (
    <>
      <CaseHead
        as={teaser ? 'p' : 'h1'}
        label={project.year ? `Case study · ${project.year}` : 'Case study'}
        title={project.title}
        summary={project.summary}
        about={project}
        settled={arrival !== null}
      >
        {teaser && <NextIndicator trackRef={trackRef} />}
      </CaseHead>
      {teaser ? (
        <div className="case-hero__media">
          <PixelImage
            src={project.hero.src}
            ratio={project.hero.ratio}
            alt={project.hero.alt}
            trigger="teaser"
            onReveal={onReveal}
          />
          <HeroCaption project={project} teaser />
        </div>
      ) : (
        <HeroMedia project={project} revealed={arrival?.heroRevealed ?? false} />
      )}
    </>
  );
}
