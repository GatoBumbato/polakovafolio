import type { Project } from '../types';

export const posteLente: Project = {
  id: 'poste-lente',
  title: 'Poste Lente',
  summary: 'A shop and a campaign for a fictional Prague brand for writing letters.',
  role: ['Design', 'Development', 'Instagram Campaign'],
  year: '2026',
  category: 'Fictional brand · Letter kit',
  location: 'Non-commercial portfolio project',
  facts: {
    team: 'Solo: design, development and campaign',
    timeline: '2026 · waitlist done, campaign and stage two in progress',
    tools: 'Figma, Next.js, TypeScript, Tailwind CSS, Supabase, Playwright with axe-core, Vercel',
    outcome:
      'A product page with a waitlist in Czech and English, a clickable shop prototype and the first Instagram post; nothing is sold',
    // axe-core 4.14.1, WCAG 2.2 A and AA: Czech and English, 1280 px and 390 px, before and after joining.
    metric: '0 axe violations on the waitlist page',
  },
  hero: {
    src: 'poste-lente/cover.webp',
    ratio: '16/10',
    alt: 'A visualisation of the kit: red envelopes tucked over cream paper with POSTE LENTE pressed into it, on a pale grey ground',
  },
  prototype: { src: 'proto/poste-lente/index.html#en' },
  blocks: [
    {
      type: 'text',
      label: 'About',
      paragraphs: [
        'Poste Lente is a fictional Prague brand for writing letters. Its product is a kit for one letter: a sheet of natural paper with a blind-embossed logo, a red envelope and a card with one sentence, priced at CZK 1,600 (€65) and aimed at people aged 20 to 35.',
        'It is a non-commercial portfolio project and nothing is sold. I did the design and the development: the shop, the waitlist and the Instagram campaign.',
      ],
    },
    {
      type: 'text',
      label: 'Language',
      paragraphs: [
        'The posts are in Czech; their lines are translated below. The website preview opens in English; switch to Czech with Česky at the top.',
      ],
    },
    {
      type: 'text',
      label: 'Problem',
      paragraphs: [
        'A kit that hasn’t been made yet has to feel worth waiting for, without a price in the posts and without a photo of the finished product.',
      ],
    },
    {
      type: 'text',
      label: 'Key decisions',
      paragraphs: [
        'Every post opens on the same upright red envelope, so the profile reads as a wall of letters and a swipe opens one.',
        'One layout for every text slide: a label in capitals at the top left, a thin line, the sentence in a serif at the bottom and one word in red script. The text slides share the grey of the photo.',
        'Nothing personal in the posts: no faces, no rooms, nothing that shows where anyone lives, no price and no brand name on the slides.',
        'Posts carry no link, so the caption points to the bio; the posts about the waitlist go out only once the site is live.',
        'The same carousel is prepared as an ad: a Sign up bar slides out under the picture and opens the waitlist straight from the post.',
      ],
    },
    {
      type: 'image',
      src: 'poste-lente/instagram-first-post.webp',
      ratio: '2880/1031',
      alt: 'The first post, four slides in Czech: the red envelope; Letter — Dearest, some things are hard not only to say but also to hear; About letters, on red — a long message doesn’t always give those things the weight they deserve, a letter does; Letter kit — for you, paper, a red envelope and a card with one sentence, with a Follow us button',
    },
    {
      type: 'image',
      src: 'poste-lente/instagram-receiving.webp',
      ratio: '2880/864',
      alt: 'A post about receiving the letter, five slides in Czech: the red envelope; Mailbox — in the mailbox, a red envelope among bills and flyers; Envelope, on red — in your hand, it’s heavier than you expect; Paper, on cream — under your fingers, thick natural paper; Letter — a letter like that has weight, Munken Pure 150 g paper',
    },
    {
      type: 'image',
      src: 'poste-lente/instagram-card.webp',
      ratio: '2880/1031',
      alt: 'A post with the sentence from the card, two slides in Czech: the red envelope; Card — If a word could be a caress, who would you write to? Answer in the comments',
    },
    {
      type: 'text',
      label: 'In English',
      paragraphs: [
        'First post: “Dearest, some things are hard not only to say but also to hear.” “A long message doesn’t always give those things the weight they deserve. A letter does.” “For you: paper, a red envelope and a card with one sentence.”',
        'Receiving: “In the mailbox, a red envelope among bills and flyers.” “In your hand, it’s heavier than you expect.” “Under your fingers, thick natural paper.” “A letter like that has weight.”',
        'The card: “If a word could be a caress, who would you write to?” Answer in the comments.',
        'The ad: “In the kit: natural paper, 1 sheet; red envelope, 1; card with a sentence, 1.” “When the kit opens, you’ll be the first to know.” Join the waitlist. Its text begins: “A red envelope among bills and flyers. In your hand, it’s heavier than you expect.” The bar under the picture says Sign up.',
      ],
    },
    {
      type: 'text',
      label: 'Website',
      paragraphs: [
        'The product page has a waitlist instead of a checkout: the planned price is shown, but there are no pre-orders and no payments. The form asks for an email address and consent, nothing more, and stores them in Supabase.',
        'One red moment per view on a library-white page, in the red of the envelope.',
        'The story ends with my signature in red script, and joining the waitlist stamps the form: Posted · Prague · the date. The 404 page says Return to sender, and the favicon is a red envelope.',
        'For AI agents that shop for people, the kit is also described as data: schema.org ProductGroup and Offer markup, a JSON feed, agents.md and llms.txt.',
        'The website screens, variables and components are in Figma, and the rest of the shop exists as a clickable prototype: the product page, the basket, the checkout and the confirmation, with orders and payments simulated.',
        'Accessibility and keyboard tests run in Playwright with axe-core, which finds no WCAG 2.2 AA violations on the waitlist page. CI runs in GitHub Actions, and the site is deployed on Vercel.',
      ],
    },
    {
      type: 'image',
      src: 'poste-lente/website.webp',
      ratio: '16/10',
      alt: 'The waitlist page in English: red envelopes over cream paper on the left; on the right The Letter Kit, A letter with weight, the planned price and the form to join the waitlist',
    },
    {
      type: 'phones',
      items: [
        {
          src: 'poste-lente/phone-instagram-post.webp',
          alt: 'The last slide of the carousel as an ad on Instagram: “When the kit opens, you’ll be the first to know” in Czech, a button to join the waitlist and a blue Sign up bar under the picture',
        },
        {
          video: 'poste-lente/phone-tour.mp4',
          poster: 'poste-lente/phone-tour.webp',
          still: 'poste-lente/phone-instagram.webp',
          label:
            'The planned campaign on a phone, as a mock-up: the Poste Lente profile on Instagram, a tap on a post in the grid, the carousel as an ad with a Sign up bar that slides out under the picture, a swipe through its four slides, then a tap on the bar opens the waitlist website in Instagram’s browser, which scrolls from the form down to the story and the signature',
        },
        {
          src: 'poste-lente/phone-waitlist.webp',
          alt: 'The waitlist page on a phone after joining: the red stamp “Posted · Prague · 22/12/2026” and “You’re on the list.”, then the sentence from the card in the kit',
        },
      ],
    },
    {
      type: 'text',
      label: 'Outcome',
      paragraphs: [
        'Done: the product page with a waitlist in Czech and English, a privacy page, security headers, the layer for AI agents, accessibility and keyboard tests, CI in GitHub Actions, and the first Instagram post and bio.',
        'In progress: the live address postelente.com, the README in my own words, an agent test, the campaign with a link to the waitlist, and stage two: a creator kit, a video, a carousel and a poster.',
        'The product photo is a visualisation; photos of the finished kit will follow after production. The use of AI is stated in the README.',
      ],
    },
    {
      type: 'details',
      label: 'Details',
      items: [
        ['Status', 'Fictional brand, non-commercial — nothing is sold'],
        ['Instagram', '@postelente'],
        ['Languages', 'Posts in Czech, website in Czech and English'],
        ['Stack', 'Next.js, TypeScript, Tailwind CSS, Supabase, Playwright with axe-core, Vercel'],
        ['Figma', 'Website screens', 'https://www.figma.com/design/6n1LbazE4DAM2cRRN0r2vh'],
      ],
    },
  ],
};
