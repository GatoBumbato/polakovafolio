import { BootContext } from '@/app/boot';
import type { ViewId } from '@/app/routes';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { projects } from '@/content/projects';
import { AboutPage } from '@/pages/AboutPage';
import { CasePage } from '@/pages/CasePage';
import { CvPage } from '@/pages/CvPage';
import { HomePage } from '@/pages/HomePage';
import { WorkPage } from '@/pages/WorkPage';

const PAGES = { home: HomePage, work: WorkPage, about: AboutPage, cv: CvPage };

/** One page as it stands once every entrance has played: no loader, no game, nothing that waits for a script. */
export function StaticPage({ view }: { view: ViewId }) {
  const project = projects[view];
  const Page = PAGES[view as keyof typeof PAGES];
  return (
    <BootContext value={true}>
      <SiteHeader view={view} />
      {project ? <CasePage project={project} visit={0} arrival={null} /> : <Page active visit={0} />}
      {!project && <SiteFooter withSkills={view !== 'cv'} />}
    </BootContext>
  );
}
