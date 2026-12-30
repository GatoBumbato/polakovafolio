import type { Facts, Project } from '@/content/types';

/** The outcome always ends with a number. */
export const outcomeOf = ({ outcome, metric }: Facts) => `${outcome} · ${metric}`;

/** The block every case study opens with: the same five names on every page, for people and for machines. */
export const keyFacts = ({ role, facts }: Pick<Project, 'role' | 'facts'>): [string, string][] => [
  ['Role', role.join(' · ')],
  ['Team', facts.team],
  ['Timeline', facts.timeline],
  ['Tools', facts.tools],
  ['Outcome', outcomeOf(facts)],
];
