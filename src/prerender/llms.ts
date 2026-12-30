import { cvFiles, profile, skills } from '@/content/site';
import type { Project } from '@/content/types';
import { outcomeOf } from '@/lib/keyFacts';
import { absolute, availability, cases, skillName, urlOf } from './facts';
import { markdownPath } from './caseMarkdown';

/** One line for each case study: what it is, how it ended and where to read it. */
function caseLine({ id, title, summary, description, facts }: Project): string {
  const about = description ?? `${summary} Outcome: ${outcomeOf(facts)}.`;
  return `- [${title}](${urlOf(id)}): ${about} [Markdown](${absolute(markdownPath(id))})`;
}

/** /llms.txt: who I am and where everything is, for an assistant that reads one file (llmstxt.org). */
export function llms(): string {
  return `# ${profile.name}

> ${profile.jobTitle} in ${profile.city} who designs digital products and builds their front end.

Her work runs from brand identity and design systems to product UI and production front-end code. She has designed for clients since 2017, worked remotely since 2022 and built her own front end since ${profile.frontEndSince}; since October 2025 she has worked at a Czech agency, hired for its front end and now in charge of all its design as well. Based in ${availability()} Email: ${profile.email}

Skills: ${skills.map(skillName).join(', ')}.

## Case studies

${cases.map(caseLine).join('\n')}

## CV

- [CV](${urlOf('cv')}): experience, education, skills and contact on one page
- [CV as data](${absolute(cvFiles.json)}): the same CV in JSON Resume format
- [CV as a PDF](${absolute(cvFiles.pdf)}): the same CV on one A4 page

## About

- [About](${urlOf('about')}): background, client feedback and way of working
- [LinkedIn](${profile.linkedIn}): professional profile
`;
}
