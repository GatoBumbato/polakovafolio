import type { Project } from '../types';

export const lusq: Project = {
  id: 'lusq',
  title: 'LUSQ',
  summary: 'An investment flat, chosen online.',
  role: ['Sole Designer', 'UI/UX Design', 'Live Prototype'],
  year: '2026',
  category: 'Real estate investment',
  location: 'Competition proposal',
  facts: {
    team: 'Solo',
    timeline: '2026 · entered in a competition',
    tools: 'Figma · live prototype in HTML, CSS and JavaScript, 3D scenes in Three.js',
    outcome: 'Competition proposal, working prototype in Czech and English',
    // Prototype: Explore LUSQ, Apartments; every card of the list carries the yield.
    metric: 'every flat’s yield in 2 clicks',
  },
  hero: {
    src: 'lusq/cover.webp',
    ratio: '16/10',
    alt: 'LUSQ landing page: the outlined logotype over dark green with the claim about an investment apartment',
  },
  prototype: { src: 'proto/lusq/index.html#en', ground: '#081c15' },
  blocks: [
    {
      type: 'text',
      label: 'About',
      paragraphs: [
        'A redesign proposal for LUSQ, a Czech service where you choose an investment flat online and they handle the legal work, the renovation and the tenant.',
        'A solo project, now entered in a competition.',
      ],
    },
    {
      type: 'text',
      label: 'Language',
      paragraphs: ['The prototype opens in English; switch to Czech with CZ at the top.'],
    },
    {
      type: 'text',
      label: 'Problem',
      paragraphs: [
        'The site has to explain an idea many visitors don’t know yet: a real flat as an investment instead of a fund.',
      ],
    },
    {
      type: 'text',
      label: 'Key decisions',
      paragraphs: [
        'A tile hub instead of a long menu: one screen holds every destination — apartments, Brick vs paper, how it works, about us, then FAQ, news, sign-up and login.',
        'A 3D story for Brick vs paper: five scenes compare a flat with paper assets — paper blowing away, paper burning in a crisis, the brick house, the house on the land registry map and the rent arriving every month.',
        'Yield on every flat card: the price plus the net annual and monthly yield, so visitors compare flats as investments, not as homes.',
        'Two brand rules: anything you press is round and everything else is square, and the second half of every heading is green.',
      ],
    },
    {
      type: 'text',
      label: 'Outcome',
      paragraphs: [
        'A working prototype in Czech and English, with the tile hub, the 3D story and the flat listing, plus tokens and components in Figma. The net yield of every flat is 2 clicks from the landing page.',
      ],
    },
    {
      type: 'details',
      label: 'Details',
      items: [
        ['Scope', 'Website redesign, Czech and English'],
        ['Status', 'Proposal — entered in a competition'],
        ['Figma', 'Tokens and components', 'https://www.figma.com/design/lmkM049WDcrabULFn9wRra'],
      ],
    },
    {
      type: 'reel',
      src: 'lusq/story-3d.mp4',
      poster: 'lusq/story-3d.webp',
      ratio: '1440/900',
      label:
        'The Brick vs paper story in English, clicked through its five 3D scenes: paper blowing away, paper burning in a crisis, a brick house, the house on the land registry map and the rent arriving every month; each scene stays long enough to read its heading',
    },
    {
      type: 'phones',
      items: [
        {
          src: 'lusq/phone-home.webp',
          alt: 'The landing page on a phone: the outlined logotype, “Investment apartment without worries with a monthly yield. We handle the rest.” and a green Explore LUSQ button',
        },
        {
          video: 'lusq/phone-tour.mp4',
          poster: 'lusq/phone-tour.webp',
          still: 'lusq/phone-story.webp',
          label:
            'The prototype on a phone, in English: the landing page, the tile menu, then the Brick vs paper story tapped through its five 3D scenes',
        },
        {
          src: 'lusq/phone-hub.webp',
          alt: 'The tile menu on a phone: apartments for investment, Brick vs paper, how it works, about us and frequently asked questions, each a tile',
        },
      ],
    },
    {
      type: 'image',
      src: 'lusq/apartments.webp',
      ratio: '1440/1140',
      alt: 'Apartments listing: the title with the filters for current and sold flats, then cards with a photo, the price and the net annual and monthly yield of each flat',
    },
  ],
};
