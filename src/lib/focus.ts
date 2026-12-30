import { projectOrder, type Focus } from '@/content/site';
import { isPrerender } from './env';

function readFocus(): Focus | null {
  if (isPrerender) return null;
  const value = new URLSearchParams(location.search).get('focus');
  return value === 'engineer' || value === 'designer' ? value : null;
}

export const focus = readFocus();

/** The ids of the projects in the order of the current focus; the default order without one. */
export const orderedProjects = projectOrder[focus ?? 'default'];

/** The next project is the next one in the list as it is shown, so the teaser always opens what it names. */
export const nextProjectId = (id: string): string =>
  orderedProjects[(orderedProjects.indexOf(id) + 1) % orderedProjects.length] ?? id;
