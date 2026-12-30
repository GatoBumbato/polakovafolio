import { listings, projects } from '@/content/projects';
import { profile, projectOrder } from '@/content/site';
import { hasAddresses } from '@/lib/address';
import { outcomeOf } from '@/lib/keyFacts';
import { pathOf, type ViewId } from './routes';

export interface Head {
  title: string;
  description: string;
  /** The page's one address, wherever this copy of it is served from. */
  url: string;
}

const signature = `${profile.name}, ${profile.jobTitle}`;
const names = projectOrder.default
  .filter((id) => id in listings)
  .map((id) => projects[id]?.title)
  .join(', ');

const PAGES: Record<string, { title: string; description: string }> = {
  home: {
    title: `${profile.name} — ${profile.jobTitle}`,
    description: `${signature} in Prague: brand, product UI, design systems and production front end in Astro, React and TypeScript.`,
  },
  work: {
    title: `Work — ${signature}`,
    description: `Case studies by ${profile.name}: ${names} and an enterprise SaaS platform under NDA.`,
  },
  about: {
    title: `About — ${signature}`,
    description: `${profile.name} has designed for clients since 2017 and built her own front end since ${profile.frontEndSince}: background, client feedback and way of working.`,
  },
  cv: {
    title: `CV — ${signature}`,
    description: `The CV of ${signature} in Prague: experience, education, skills and contact.`,
  },
};

/** What a page is called and what it is about: for the browser's tab, search results and link previews. */
export function headOf(view: ViewId): Head {
  const project = projects[view];
  const page = project
    ? {
        title: `${project.title} case study — ${profile.name}`,
        description: project.description ?? `${project.summary} ${outcomeOf(project.facts)}.`,
      }
    : PAGES[view];
  return { title: '', description: '', ...page, url: profile.url + pathOf(view) };
}

/** Keeps the tab's title and the address that is offered for sharing in step with the page on screen. */
export function showHead(view: ViewId) {
  const { title, url } = headOf(view);
  document.title = title;
  if (hasAddresses) document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
}
