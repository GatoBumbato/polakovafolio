import { pathOf } from '@/app/routes';
import { projects } from '@/content/projects';
import { profile } from '@/content/site';
import type { Project } from '@/content/types';
import { keyFacts } from '@/lib/keyFacts';
import { absolute, availability, urlOf } from './facts';
import { blockMarkdown, list, picture, section } from './markdown';

/** /work/mwcare.md; a case that names a file of its own has it in its folder. */
export function markdownPath(id: string) {
  const file = projects[id]?.markdown;
  return file ? pathOf(id) + file : pathOf(id).replace(/\/$/, '.md');
}

const byline = (label: string, id: string) =>
  `${label} · By [${profile.name}](${urlOf('home')}), ${profile.jobTitle} · Web page: ${urlOf(id)}`;

const facts = (about: Pick<Project, 'role' | 'facts'>) =>
  keyFacts(about).map(([name, fact]) => `**${name}:** ${fact}`);

const contact = () =>
  section(
    'Contact',
    `${profile.name}, ${profile.jobTitle}, ${availability()} Email: ${profile.email} · [CV](${urlOf('cv')})`,
  );

const page = (parts: string[]) => `${parts.join('\n\n')}\n`;

/** A case study as Markdown: the same facts and words as on its page, with the pictures described. */
export function caseMarkdown(project: Project): string {
  const live = [
    project.site && `**Live website:** ${project.site}`,
    project.prototype && `**Prototype:** ${absolute(project.prototype.src)}`,
  ].filter((line) => line !== undefined);

  return page([
    `# ${project.title}`,
    `> ${project.summary}`,
    byline(project.year ? `Case study · ${project.year}` : 'Case study', project.id),
    section('Key facts', list([...facts(project), ...live])),
    ...(project.locked ? [] : [picture(project.hero)]),
    ...project.blocks.flatMap(blockMarkdown),
    contact(),
  ]);
}
