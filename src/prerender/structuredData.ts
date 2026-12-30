import type { CreativeWork, Graph, Person, WebSite, WithContext } from 'schema-dts';
import { headOf } from '@/app/head';
import type { ViewId } from '@/app/routes';
import { projects } from '@/content/projects';
import { profile, skills } from '@/content/site';
import type { Project } from '@/content/types';
import { absolute, skillName, urlOf } from './facts';

const CONTEXT = 'https://schema.org';
const PERSON_ID = absolute('/#person');

const me: Person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: profile.name,
  jobTitle: profile.jobTitle,
  url: profile.url,
};

const person: Person = {
  ...me,
  email: profile.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.city,
    addressCountry: profile.countryCode,
  },
  sameAs: [profile.linkedIn],
  knowsLanguage: profile.languages,
  knowsAbout: skills.map(skillName),
};

const website: WebSite = {
  '@type': 'WebSite',
  '@id': absolute('/#website'),
  url: urlOf('home'),
  name: headOf('home').title,
  description: headOf('home').description,
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
};

function caseStudy(project: Project): WithContext<CreativeWork> {
  return {
    '@context': CONTEXT,
    '@type': 'CreativeWork',
    '@id': urlOf(project.id),
    url: urlOf(project.id),
    name: project.title,
    description: headOf(project.id).description,
    genre: 'Case study',
    inLanguage: 'en',
    ...(project.year && { dateCreated: project.date ?? project.year }),
    ...(project.topics && { about: project.topics }),
    author: me,
    // My part in it.
    creditText: `${profile.name}: ${project.role.join(', ')}`,
    keywords: [project.category.replace(' · ', ', '), ...project.role].join(', '),
  };
}

/** What a page is about, as schema.org data: me and the website on the home page, the project on a case study. */
export function structuredData(view: ViewId): Graph | WithContext<CreativeWork> | undefined {
  const project = projects[view];
  if (project) return caseStudy(project);
  return view === 'home' ? { '@context': CONTEXT, '@graph': [person, website] } : undefined;
}
