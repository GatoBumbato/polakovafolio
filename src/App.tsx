import { useMemo } from 'react';
import { BootContext, useBootSequence } from '@/app/boot';
import { GameContext } from '@/app/game';
import { NavigationContext, useNavigation } from '@/app/navigation';
import { UnlockContext } from '@/app/unlock';
import { useGameLauncher } from '@/app/useGameLauncher';
import { useUnlockedProjects } from '@/app/useUnlockedProjects';
import { useWarmUpPictures } from '@/app/useWarmUpPictures';
import { MouseGame } from '@/components/game/MouseGame';
import { Loader } from '@/components/layout/Loader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { projects } from '@/content/projects';
import { CasePage } from '@/pages/CasePage';
import { PageStack } from '@/pages/PageStack';

export function App() {
  const { gameFirst, game, titlePage, gameApi, releaseGame, closeGame } = useGameLauncher();
  // Where the game is what the visitor came for, the page's entrances wait under it and play as it slides away.
  const { loader, booted } = useBootSequence(gameFirst && game === 'open');
  const { view, visit, arrival, seen, openNext, refresh } = useNavigation();
  const navigationApi = useMemo(() => ({ openNext, refresh }), [openNext, refresh]);
  const { unlocked, unlock } = useUnlockedProjects();
  useWarmUpPictures(booted);

  const caseProject = unlocked[view] ?? projects[view];

  return (
    <BootContext value={booted}>
      <GameContext value={gameApi}>
        <NavigationContext value={navigationApi}>
          <UnlockContext value={unlock}>
            <Loader state={loader} />
            {game !== 'gone' && <MouseGame from={titlePage} onRelease={releaseGame} onGone={closeGame} />}
            <SiteHeader view={view} />
            <PageStack view={view} visit={visit} seen={seen} />
            {/* A case study ends with the next one, so it brings a contact of its own. */}
            {caseProject ? (
              <CasePage key={visit} project={caseProject} visit={visit} arrival={arrival} />
            ) : (
              <SiteFooter withSkills={view !== 'cv'} />
            )}
          </UnlockContext>
        </NavigationContext>
      </GameContext>
    </BootContext>
  );
}
