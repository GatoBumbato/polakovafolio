import { useRef, type MouseEvent } from 'react';
import { useNavigationApi } from '@/app/navigation';
import { linkTo } from '@/app/routes';
import type { Project } from '@/content/types';
import { useNextProjectRunway } from '@/hooks/useNextProjectRunway';
import { prefersReducedMotion } from '@/lib/env';
import { getHeaderHeight } from '@/lib/layout';
import { CaseHero } from '@/components/case/hero/CaseHero';
import './NextProject.scss';

/** The next case's own hero, pinned at the foot of this one; scrolling on opens it in place. */
export function NextProject({ project }: { project: Project }) {
  const section = useRef<HTMLElement>(null);
  const teaser = useRef<HTMLAnchorElement>(null);
  const track = useRef<HTMLElement>(null);
  const revealed = useRef(false);
  const { openNext } = useNavigationApi();

  useNextProjectRunway({
    section,
    teaser,
    track,
    onOpen: (overshoot) => openNext(project.id, { scrollTop: overshoot, heroRevealed: revealed.current }),
  });

  // A click scrolls down the runway, so the page opens the same way; the keyboard follows the link as usual.
  const onClick = (e: MouseEvent) => {
    const sectionEl = section.current;
    const teaserEl = teaser.current;
    if (e.detail === 0 || !sectionEl || !teaserEl) return;
    e.preventDefault();
    const runwayEnd = sectionEl.offsetHeight - teaserEl.offsetHeight;
    scrollTo({
      top: sectionEl.getBoundingClientRect().top + scrollY - getHeaderHeight() + runwayEnd + 2,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section ref={section} className="next-project" aria-label="Next project">
      <a ref={teaser} className="next-project__teaser case-hero" href={linkTo(project.id)} onClick={onClick}>
        <span className="sr-only">Next project: </span>
        <CaseHero project={project} teaser trackRef={track} onReveal={() => (revealed.current = true)} />
      </a>
    </section>
  );
}
