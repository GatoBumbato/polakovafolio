import { pathOf, type ViewId } from '@/app/routes';
import { projects } from '@/content/projects';
import { profile, projectOrder } from '@/content/site';
import type { Project } from '@/content/types';

/** A folder is addressed without its index.html. */
export const absolute = (path: string) =>
  new URL(path, profile.url).href.replace(/index\.html(?=$|[?#])/, '');

export const urlOf = (view: ViewId) => absolute(pathOf(view));

/** Every case study, in the order of the site. */
export const cases: Project[] = projectOrder.default.flatMap((id) => projects[id] ?? []);

export const skillName = ([skill, covers]: [string, string?]) => (covers ? `${skill} (${covers})` : skill);

/** Where I am and how I can be hired, in one sentence. */
export function availability(): string {
  const terms = [profile.workplace, profile.contract, profile.notice].join(', ');
  return `${profile.city}, ${profile.country} (${profile.timeZone}). ${terms}.`;
}

/** What the content does not say yet, for the build to report. */
export const missingFacts = (): string[] => [
  ...Object.values(projects)
    .filter(({ year }) => !year)
    .map(({ id }) => `the year of "${id}" in src/content/projects.ts`),
];
