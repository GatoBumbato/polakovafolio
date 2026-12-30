import { useContext, useEffect, useRef, useState } from 'react';
import { GameContext } from '@/app/game';
import { GameOpening } from '@/components/game/opening/GameOpening';
import { loaded, openingPictures, runPictures, useTallStage } from '@/components/game/opening/openingStage';
import { SceneBox } from '@/components/game/scene/SceneBox';
import { gameCopy } from '@/content/game/copy';
import { levels } from '@/content/game/levels';
import { getHeaderHeight } from '@/lib/layout';
import { observe } from '@/lib/observe';
import './HomeGame.scss';

/** With no more of it than this under the header, in pixels, the title page counts as scrolled past. */
const SLIVER = 8;

/**
 * The first thing on the home page: the title page of the game, with the page's own statement showing under it. It
 * holds nobody up. Whoever wants to play presses the button, and the game grows out of this very picture; everyone
 * else scrolls on. While it lies under the site's header, the header is light like the floor.
 */
export function HomeGame({ active }: { active: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { play, playing } = useContext(GameContext);
  const tall = useTallStage();
  const [dressedFor, setDressedFor] = useState<boolean>();
  const [awake, setAwake] = useState(false);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    let live = true;
    void loaded(openingPictures(tall)).then(() => {
      if (!live) return;
      setDressedFor(tall);
      void loaded(runPictures);
    });
    return () => {
      live = false;
    };
  }, [tall]);

  useEffect(() => {
    const el = ref.current;
    if (el) return observe(el, {}, (entry) => setAwake(entry.isIntersecting));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    const page = document.documentElement;
    const update = () =>
      page.classList.toggle(
        'is-header-on-game',
        el.getBoundingClientRect().bottom > getHeaderHeight() + SLIVER,
      );
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
      page.classList.remove('is-header-on-game');
    };
  }, [active]);

  // The animals run the moment the game takes over, so their pictures have to be in.
  const start = () => {
    setStarting(true);
    void loaded(runPictures).then(() => {
      setStarting(false);
      if (ref.current) play(ref.current);
    });
  };

  return (
    <section ref={ref} className="home-game" aria-label={gameCopy.name}>
      <SceneBox tall={tall} screen="opening">
        <GameOpening
          tall={tall}
          text={gameCopy.lead}
          aside={gameCopy.task(levels.length)}
          action={{ label: gameCopy.start, run: start, spent: starting }}
          dressed={dressedFor === tall}
          awake={awake && !playing}
        />
      </SceneBox>
    </section>
  );
}
