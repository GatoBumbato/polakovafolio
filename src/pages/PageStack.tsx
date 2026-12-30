import type { PageId } from '@/app/routes';
import { AboutPage } from './AboutPage';
import { CvPage } from './CvPage';
import { HomePage } from './HomePage';
import { WorkPage } from './WorkPage';

const PAGES = { home: HomePage, work: WorkPage, about: AboutPage, cv: CvPage };

interface PageStackProps {
  view: string;
  visit: number;
  seen: string[];
}

/** Once shown, these pages stay mounted, so a revealed picture or a played entrance stays as it was. */
export function PageStack({ view, visit, seen }: PageStackProps) {
  return (Object.keys(PAGES) as PageId[]).map((id) => {
    const Page = PAGES[id];
    return seen.includes(id) && <Page key={id} active={view === id} visit={visit} />;
  });
}
