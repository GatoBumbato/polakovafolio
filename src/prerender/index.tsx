import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { allViews, pathOf } from '@/app/routes';
import { projects } from '@/content/projects';
import { profile } from '@/content/site';
import { caseMarkdown, markdownPath } from './caseMarkdown';
import { robots, sitemap } from './crawlers';
import { missingFacts } from './facts';
import { llms } from './llms';
import { NotFoundPage } from './NotFoundPage';
import { oldLinks, pageHead } from './pageHead';
import { resume } from './resume';
import { StaticPage } from './StaticPage';

/** A page to be set into the built index.html: what goes into its <head> and into #root. */
interface Page {
  file: string;
  head: string;
  body: string;
  /** False for a page that stays plain HTML. */
  app: boolean;
}

const BLOCK_END = /<\/(?:header|nav|main|section|article|footer|div|p|h[1-3]|ul|ol|li|dl|dt|dd|figure)>/g;

/** One block to a line, so that a reader that only drops the tags does not run the words together. */
const html = (node: ReactNode) => renderToStaticMarkup(node).replace(BLOCK_END, '$&\n');

export const pages: Page[] = [
  ...allViews.map((view) => ({
    file: `${pathOf(view)}index.html`.slice(1),
    head: (view === 'home' ? `${oldLinks()}\n    ` : '') + pageHead(view),
    body: html(<StaticPage view={view} />),
    app: true,
  })),
  {
    file: '404.html',
    head: `<title>Not found — ${profile.name}</title>\n    <meta name="robots" content="noindex" />`,
    body: html(<NotFoundPage />),
    app: false,
  },
];

const markdown = Object.values(projects).map((project) => ({
  file: markdownPath(project.id).slice(1),
  text: caseMarkdown(project),
}));

/** Every other file, as text. `date` is the day of the build. */
export const files = (date: string) => [
  ...markdown,
  { file: 'llms.txt', text: llms() },
  { file: 'resume.json', text: `${JSON.stringify(resume(), null, 2)}\n` },
  { file: 'robots.txt', text: robots() },
  { file: 'sitemap.xml', text: sitemap(date) },
];

export { missingFacts };
