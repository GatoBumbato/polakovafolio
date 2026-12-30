import { describe, expect, it } from 'vitest';
import { cx } from './cx';

describe('cx', () => {
  it('joins the class names that are set', () => {
    expect(cx('card', false, null, undefined, 'is-active')).toBe('card is-active');
  });

  it('gives an empty string when nothing is set', () => {
    expect(cx(false, null)).toBe('');
  });
});
