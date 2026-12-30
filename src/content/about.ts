import { profile } from './site';

/** Paragraphs may carry links, written as [text](url). */
export const background = [
  'I studied design and have worked with clients since 2017: brand, print, websites, illustration and 3D.',
  'From 2022 to 2024 I was the in-house designer of a crypto-mining startup in Delaware, working remotely and directly with the founder on its rebrand, website, client dashboards and sales decks. In summer 2025 I designed the website and fundraising campaign for Mfangano Island Girls’ Secondary School in Kenya, the only girls’ boarding school on the island.',
  `I have written front-end code since ${profile.frontEndSince}, after courses in JavaScript, Sass, React and TypeScript. In October 2025 I joined Netlion, a Czech agency, as a remote front-end developer writing production code by hand, and then took over all of its design as well. My first builds there were the front end of [Praha sportovní](https://www.prahasportovni.cz/), the City of Prague’s sports directory (since taken over by a colleague), and components for the [Vako](https://vakomobiliar.cz/) e-shop. Today I do both, which makes me a Design Engineer: I design the product and ship its production front end myself.`,
];

export const feedback = {
  quotes: [
    '“Eliška was an absolute pleasure to work with. Sharp, witty, innovative, without crossing the boundaries. The experience with designers can sometimes be difficult and frustrating due to your requests being tossed and twisted in their visions, rather than your own. This was not my experience with Eliška. She works hard to try and understand the client’s needs and implement their desires with the spark of her lovely creativity.”',
    '“Eliška created the perfect environment for our employees to thrive and close deals. The website alone is a pitch.”',
  ],
  source: '— Donovan Whalen, CEO, Futura Farming',
};

export const process = {
  lead: 'From mockups to a living interface.',
  intro:
    'I used to work the classic way: components and a variable system in Figma, then a manual handoff to the front end. Now I design directly in code. I see the mobile and desktop layouts side by side as a real, working interface rather than static mockups, and I turn the result into clean, reusable components within the project’s production architecture.',
  before: {
    title: 'Figma, then a manual handoff',
    points: [
      'Components and variables in Figma',
      'Static mockups for mobile and desktop separately',
      'Manual handoff to the front end, step by step',
    ],
  },
  now: {
    title: 'Design in code, no handoff',
    points: [
      'Page layouts as live code, right in the editor',
      'Mobile and desktop side by side, instantly',
      'My own review of quality, semantics and architecture',
    ],
  },
  token: '--token-source: figma; /* variables still live in Figma — the code follows them as rules */',
};
