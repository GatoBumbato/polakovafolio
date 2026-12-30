import { describe, expect, it } from 'vitest';
import { keyFacts, outcomeOf } from './keyFacts';

const facts = { team: 'Solo', timeline: '2026', tools: 'Figma', outcome: 'Live', metric: '3 pages' };

describe('keyFacts', () => {
  it('ends the outcome with its number', () => {
    expect(outcomeOf(facts)).toBe('Live · 3 pages');
  });

  it('keeps the same five names in the same order', () => {
    const names = keyFacts({ role: ['Design', 'Front end'], facts }).map(([name]) => name);
    expect(names).toEqual(['Role', 'Team', 'Timeline', 'Tools', 'Outcome']);
  });
});
