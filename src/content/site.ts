/** Who the site is about. The visible texts and the files for machines (src/prerender) are both written from here. */
export const profile = {
  name: 'Eliška Poláková',
  jobTitle: 'Product Designer & Design Engineer',
  url: 'https://polakovafolio.com',
  email: 'eli.polakova1@gmail.com',
  city: 'Prague',
  country: 'Czechia',
  countryCode: 'CZ',
  timeZone: 'CET',
  workplace: 'Remote or hybrid',
  contract: 'employment or contract',
  notice: 'available with one month’s notice',
  /** Said the same way on the site, in the CV and in the files for machines. */
  frontEndSince: 2024,
  linkedIn: 'https://www.linkedin.com/in/eli%C5%A1ka-pol%C3%A1kov%C3%A1-90107539b/',
  linkedInName: 'eliška-poláková-90107539b',
  languages: ['cs', 'en'],
  /** Why there is no code to look through. */
  codeNote:
    'My work code belongs to the company, so it isn’t public. I’m happy to be tested on it at interview.',
};

/** The same CV as a page of the site, as a PDF and as data. */
export const cvFiles = { pdf: 'cv/Eliska-Polakova-CV.pdf', json: 'resume.json' };

/** What I work with, as [skill, what it covers]. */
export const skills: [string, string?][] = [
  ['Product design'],
  ['UX/UI design'],
  ['AX design', 'Agent Experience'],
  ['Design systems'],
  ['Figma', 'Variables'],
  ['Prototyping'],
  ['React'],
  ['Next.js'],
  ['TypeScript'],
  ['JavaScript', 'and its libraries'],
  ['HTML'],
  ['CSS'],
  ['Sass'],
  ['Tailwind CSS'],
  ['Astro'],
  ['Accessibility', 'WCAG, Playwright + axe-core'],
  ['AI-assisted development', 'Claude Code'],
];

/** The project under NDA: shown as a panel, never as a card with pictures. */
export const ndaProject = {
  id: 'mega-project',
  /** Followed by the number of the project. */
  label: 'Largest project so far',
  title: 'Enterprise SaaS Platform',
  description:
    'An AI app builder and the marketing website that presents it: two products under one brand. Over about a year, I have designed the brand identity, with a custom font and icon, and one design system for both products, packaged as a toolkit for prototyping, and built the entire front end.',
  roles: ['Lead Designer', 'Brand Identity', 'Design System', 'Front-end Development'],
  cta: 'Case study under NDA · access code on request',
};

/**
 * ?focus=engineer or ?focus=designer reorders the same projects and changes one line of the introduction,
 * so one link can lead with the code and another with the design.
 */
export type Focus = 'engineer' | 'designer';

/** The projects as the site shows them, one after another: on the home page, in the work list and from case to case. */
export const projectOrder: Record<Focus | 'default', string[]> = {
  default: [
    'mwcare',
    ndaProject.id,
    'ct24-accessibility',
    'bodyforming',
    'praha-sportovni',
    'lusq',
    'poste-lente',
  ],
  engineer: [
    'mwcare',
    ndaProject.id,
    'ct24-accessibility',
    'praha-sportovni',
    'bodyforming',
    'poste-lente',
    'lusq',
  ],
  designer: [
    'lusq',
    ndaProject.id,
    'ct24-accessibility',
    'bodyforming',
    'mwcare',
    'poste-lente',
    'praha-sportovni',
  ],
};

export const focusIntro: Record<Focus, string> = {
  engineer: `Front end since ${profile.frontEndSince}, in production since 2025. Toolkit: TypeScript, JavaScript, Astro, Sass, React and design tokens.`,
  designer:
    'End-to-end product design: LUSQ’s investment flow, Bodyforming’s booking and admin, MWCare’s two audiences, one enterprise design system.',
};
