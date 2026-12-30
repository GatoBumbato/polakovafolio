import type { Project } from '../types';

export const mwcare: Project = {
  id: 'mwcare',
  title: 'MWCare Platform',
  summary: 'A calm website for a telemedicine platform.',
  role: ['Lead Designer', 'UI/UX Design', 'Live Prototype', 'Front-end Development'],
  year: '2026',
  category: 'Healthtech',
  location: 'Website live · App redesign in progress',
  facts: {
    team: 'Design and front end of the website by me · the app is built by the back-end developers',
    timeline: '2026 · website live, app redesign in progress',
    tools: 'Figma, Astro',
    outcome: 'The first production website, live at mwcare-platform.eu',
    // Every page the live site links to, 25 December 2026.
    metric: '23 pages',
  },
  hero: {
    src: 'mwcare/teleconsultation.webp',
    ratio: '16/10',
    alt: 'Teleconsultation page: the headline in a white card over a photo of a nurse with a headset at her computer',
  },
  site: 'https://mwcare-platform.eu',
  blocks: [
    {
      type: 'text',
      label: 'About',
      paragraphs: [
        'The first production website of a telemedicine platform for GPs and paediatricians across Czechia: teleconsultation, an AI voice service and remote measurement. The platform comes from software engineer Jiří\u00a0Potůček, whose work on telemedicine won the 2023 ABB Invence award.',
        'I designed the structure and the site, prototyped it live and wrote its front end. The app is built by the back-end developers; I am now leading its redesign.',
      ],
    },
    {
      type: 'text',
      label: 'Czech UI',
      paragraphs: [
        'The site is in Czech. In the menu, “AI-hlasová služba” is the AI voice service, “Telekonzultace” teleconsultation, “Vzdálené měření” remote measurement, “Přístroje” the devices and “Pro pacienty” the section for patients.',
      ],
    },
    {
      type: 'text',
      label: 'Problem',
      paragraphs: [
        'One site serves two audiences: doctors deciding whether to bring the platform into their practice, and patients, some of them without a smartphone, who need to order a measurement.',
      ],
    },
    {
      type: 'text',
      label: 'Key decisions',
      paragraphs: [
        'Calm by design: one action colour and one primary button per screen.',
        'A separate path for patients: a “Jste pacient?” link on the first screen leads to how to order a measurement, so the rest of the page can speak to doctors.',
        'Devices as comparable cards: what each one measures, whether it can be bought or borrowed, how its readings reach the doctor, and the price.',
      ],
    },
    {
      type: 'text',
      label: 'Outcome',
      paragraphs: [
        'The website is live at mwcare-platform.eu, built in Astro: 23 pages, six of them about single devices. I am now leading the app’s redesign; its design system, with tokens and components, is in progress.',
      ],
    },
    {
      type: 'details',
      label: 'Details',
      items: [
        ['Stack', 'Astro'],
        ['Status', 'Website live · App redesign in progress'],
        ['Website', 'mwcare-platform.eu', 'https://mwcare-platform.eu/'],
        [
          'Figma',
          'Design system: tokens and components',
          'https://www.figma.com/design/7gP5vzFRpmrBWZoipLjgK4',
        ],
      ],
    },
    {
      type: 'phones',
      items: [
        {
          src: 'mwcare/phone-voice.webp',
          alt: 'The AI voice service on a phone: a photo of a smiling older woman on a call, a short text about a virtual nurse who rings the patient and writes the answers into the patient’s record, and a button to arrange a demonstration',
        },
        {
          video: 'mwcare/phone-sign-in-tour.mp4',
          poster: 'mwcare/phone-sign-in-tour.webp',
          still: 'mwcare/phone-sign-in.webp',
          label:
            'Sign-in on a phone, from the prototype: a tap on the account icon opens the dialog over the devices page, an email address is typed, then the dialog switches to registration — the address is fictional and nothing is sent',
        },
        {
          src: 'mwcare/phone-devices.webp',
          alt: 'The devices on a phone: a card with a photo of an upper-arm blood pressure monitor, how its readings reach the platform, its price and whether it can be borrowed',
        },
      ],
    },
    {
      type: 'image',
      src: 'mwcare/devices.webp',
      ratio: '1440/1018',
      alt: 'Devices page: the measuring devices as cards, each with a product photo, what it measures, whether it can be bought or borrowed, how its readings reach the doctor and the price',
    },
  ],
};
