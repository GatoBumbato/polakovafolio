import type { Project } from '../types';

export const megaProject: Project = {
  id: 'mega-project',
  title: 'Enterprise SaaS Platform',
  summary: 'An AI app builder and its marketing website, under NDA.',
  role: ['Lead Designer', 'Brand Identity', 'Design System', 'Front-end Development'],
  year: '2025',
  category: 'AI app builder · Two products',
  location: 'Confidential · NDA',
  facts: {
    team: 'All design and the entire front end by me · the rest of the team is confidential',
    timeline: '2025 – present · about a year so far',
    tools: 'My own design system, packaged as a toolkit for prototyping · stack under NDA',
    outcome: 'Brand, design system and the entire front end · details under NDA, shown in interviews',
    metric: '2 products on 1 design system',
  },
  hero: { src: 'mega-project/cover.webp', ratio: '16/10', alt: 'Locked case study' },
  // The case study itself is only in this encrypted file; the access code opens it.
  locked: 'locked/saas.json',
  blocks: [
    {
      type: 'text',
      label: 'About',
      paragraphs: [
        'Two products under one brand: an AI app builder and the marketing website that presents it. I am responsible for all of the design and the entire front end: the brand identity, with a custom font and icon, and the design system for both products, packaged as a toolkit for prototyping.',
      ],
    },
    { type: 'lock' },
  ],
};
