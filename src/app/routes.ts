import { projects } from '@/content/projects';
import { projectOrder } from '@/content/site';
import { hasAddresses } from '@/lib/address';
import { focus } from '@/lib/focus';

export type PageId = 'home' | 'work' | 'about' | 'cv';
/** A page, or the id of a case study. */
export type ViewId = PageId | string;

const PAGES: Record<PageId, string> = { home: '/', work: '/work/', about: '/about/', cv: '/cv/' };

/** Names that links used to have. */
export const OLD_NAMES: Record<string, ViewId> = { ct24: 'ct24-accessibility' };

export const isCase = (view: ViewId) => view in projects;

export const allViews: ViewId[] = [...Object.keys(PAGES), ...projectOrder.default];

/** Where a page lives on the site: always a folder with an index.html in it. */
export const pathOf = (view: ViewId) => PAGES[view as PageId] ?? `/work/${view}/`;

/** /work/, /work/index.html and /work are one address. */
const trimmed = (path: string) => path.replace(/(index\.html)?$/, '').replace(/\/$/, '');

export const viewAt = (path: string) => allViews.find((view) => trimmed(pathOf(view)) === trimmed(path));

/** The view the address bar shows; anything unknown leads home. "#contact" is a place on a page, not a view. */
export function currentView(): ViewId {
  if (hasAddresses) return viewAt(location.pathname) ?? 'home';
  const hash = location.hash.slice(1);
  const name = OLD_NAMES[hash] ?? hash;
  return allViews.includes(name) ? name : 'home';
}

/** A link to a page. One link into the site can ask for a focus; it is kept from page to page. */
export function linkTo(view: ViewId) {
  if (!hasAddresses) return `#${view}`;
  return pathOf(view) + (focus ? `?focus=${focus}` : '');
}

export const viewElement = (view: ViewId) => document.getElementById(`v-${view}`);
