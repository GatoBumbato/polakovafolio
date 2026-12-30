import { HomeGame } from '@/components/home/HomeGame';
import { HomeHero } from '@/components/home/HomeHero';
import { HomeIntro } from '@/components/home/HomeIntro';
import { NdaTile } from '@/components/home/NdaTile';
import { ProjectTile } from '@/components/home/ProjectTile';
import { View } from '@/components/layout/View';
import { listings, projects } from '@/content/projects';
import { isPrerender } from '@/lib/env';
import { orderedProjects } from '@/lib/focus';
import './HomePage.scss';

/** The projects with pictures take turns: one as wide as the screen, then one on a phone in the middle of it. */
const pictured = orderedProjects.filter((id) => id in listings);
const layoutOf = (id: string) => (pictured.indexOf(id) % 2 ? 'phone' : 'wide');

export function HomePage({ active, visit }: { active: boolean; visit: number }) {
  return (
    <View id="home" active={active} visit={visit} className="home">
      <HomeHero />
      {!isPrerender && <HomeGame active={active} />}
      <section className="project-grid" id="grid" aria-label="Selected work">
        {orderedProjects.map((id) => {
          const listing = listings[id];
          const project = projects[id];
          if (!listing || !project) return <NdaTile key={id} />;
          return <ProjectTile key={id} listing={listing} project={project} layout={layoutOf(id)} />;
        })}
      </section>
      <HomeIntro />
    </View>
  );
}
