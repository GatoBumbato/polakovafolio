const COUNT_WORDS = ['no', 'one', 'two', 'three', 'four', 'five'];
const TIMES = ['never', 'once', 'twice'];
const word = (count: number) => COUNT_WORDS[count] ?? String(count);
const times = (count: number) => TIMES[count] ?? `${word(count)} times`;

/** Every line of the game. */
export const gameCopy = {
  brand: 'Eliška Poláková',
  name: 'Mouse hide-and-seek',
  lead: 'The mouse is in the house.',
  task: (count: number) => `Find it ${times(count)}.`,
  start: 'Start looking',
  skip: 'Skip the game',
  place: (index: number, count: number, name: string) => `Hiding place ${index} of ${count} · ${name}`,
  ask: 'Where is the mouse?',
  found: 'Found it.',
  next: 'On to the next hiding place.',
  won: (count: number) => `Found ${times(count)}.`,
  back: 'Back to the portfolio.',
  spot: 'The hidden mouse',
  spotFound: 'The mouse, found',
};
