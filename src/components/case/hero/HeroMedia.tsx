import { useState } from 'react';
import { CompareSlider } from '@/components/media/CompareSlider';
import { PixelImage } from '@/components/media/PixelImage';
import type { Project } from '@/content/types';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { DESKTOP_QUERY } from '@/lib/env';
import { usePrototype } from './usePrototype';
import { HeroCaption } from './HeroCaption';
import { HeroActions } from './HeroActions';
import { PrototypeBar } from '@/components/case/prototype/PrototypeBar';
import { PrototypeFrame } from '@/components/case/prototype/PrototypeFrame';
import { PrototypeSheet } from '@/components/case/prototype/PrototypeSheet';

const DEFAULT_VIEWS: [string, string][] = [['', '']];

interface HeroMediaProps {
  project: Project;
  /** Already sharp: carried over from the teaser. */
  revealed: boolean;
}

/**
 * The case page's opening picture with what it offers: the live website, and the prototype, which on a desktop lies
 * on the picture and on a phone opens over the whole screen.
 */
export function HeroMedia({ project, revealed: arrivedRevealed }: HeroMediaProps) {
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const prototype = project.prototype;
  const views = prototype?.views ?? DEFAULT_VIEWS;

  const [revealed, setRevealed] = useState(arrivedRevealed);
  const player = usePrototype(prototype, views, revealed);
  const { view, loaded, active, sheetHistory, frameSrc, tryRef, frameRef } = player;

  const inline = !!prototype && desktop;

  return (
    <div className="case-hero__media">
      {inline && (
        <PrototypeBar
          views={views}
          view={view}
          active={active}
          onView={player.chooseView}
          onClose={player.close}
          onEscape={player.close}
        />
      )}
      <PixelImage
        src={project.hero.src}
        ratio={project.hero.ratio}
        alt={project.hero.alt}
        trigger="now"
        revealed={arrivedRevealed}
        onReveal={() => setRevealed(true)}
      >
        {inline ? (
          <PrototypeFrame
            title={project.title}
            src={frameSrc}
            loaded={loaded}
            active={active}
            frameRef={frameRef}
            onNearView={player.request}
            onLoad={player.markLoaded}
            onLeave={player.deactivate}
            onEscape={player.close}
          >
            <HeroActions project={project} onTry={player.tryIt} tryRef={tryRef} />
          </PrototypeFrame>
        ) : (
          <HeroActions project={project} onTry={player.openSheet} tryRef={tryRef} />
        )}
        {project.compare && revealed && <CompareSlider {...project.compare} />}
      </PixelImage>
      <HeroCaption project={project} />
      {prototype && sheetHistory !== null && (
        <PrototypeSheet
          project={project}
          prototype={prototype}
          historyLength={sheetHistory}
          onClose={player.closeSheet}
        />
      )}
    </div>
  );
}
