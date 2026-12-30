import { profile } from './site';

/** The CV as a page, as data (resume.json) and, set separately in the design file, as a PDF: all three say the same. */
export interface Job {
  /** The dates as printed, and how long that was. */
  when: string;
  length?: string;
  /** The same dates in ISO 8601, no finer than they are known; without an end the job goes on. */
  start: string;
  end?: string;
  position: string;
  /** Who it was for. Without a name the entry is a collection of commissions. */
  company?: string;
  url?: string;
  about: string;
  /** What I did, one point each; a link is written as [text](url). */
  points: string[];
}

export interface Course {
  when: string;
  start?: string;
  end: string;
  subject: string;
  school?: string;
  note?: string;
}

export const cvIntro = {
  lead: 'Design that compiles',
  summary: `Designing for clients since 2017, building my own front end since ${profile.frontEndSince}. Remote since 2022: two years in-house at a US startup, a website and fundraising campaign for a girls’ school in Kenya, and now all design and front end at a Czech agency.`,
  phone: '+420 730 114 091',
};

export const jobs: Job[] = [
  {
    when: '10/2025 – present',
    length: '1+ year',
    start: '2025-10',
    position: 'Design Engineer',
    company: 'Netlion',
    about: 'Czech agency · Remote',
    points: [
      'Hired as a front-end developer; took over all of the agency’s design as well.',
      'Delivered 7 projects, including the [Praha sportovní](https://www.prahasportovni.cz/) front end (City of Prague) and [Vako](https://vakomobiliar.cz/) e-shop components.',
      'Designed and built the Happy Llama e-shop, which launches in 2027.',
      'Lead designer on the largest project, an enterprise SaaS website and app (NDA): brand, custom font and icon, one design system and the entire front end.',
      'Packaged the design system as a toolkit that sped up component prototyping.',
      'MWCare, a telemedicine platform for Czech doctors by award-winning engineer Jiří\u00a0Potůček: designed and built its first production website; now redesigning the app.',
    ],
  },
  {
    when: 'Summer 2025',
    start: '2025',
    end: '2025',
    position: 'Web & UI Designer',
    company: 'Mfangano Island Girls’ Secondary School',
    url: 'https://mfanganogirls.org',
    about: 'Kenya · Remote',
    points: [
      'Designed the school’s website and a fundraising campaign for its donors.',
      'For the only girls’ boarding school on Mfangano Island (120 students in 2024).',
    ],
  },
  {
    when: '04/2022 – 03/2024',
    length: '2 years',
    start: '2022-04',
    end: '2024-03',
    position: 'UI/UX & Brand Designer, in-house',
    company: 'Futura Works LLC (Futura Farming)',
    about: 'US crypto-mining startup, Delaware · Remote',
    points: [
      'Reported to the founder: rebrand, website, client UI and all graphics.',
      'Designed the sales decks for a startup with CZK 70M+ of client investment.',
      'User flows and dashboards for onboarding, hardware capacity and performance.',
      'Platform reached full client capacity; the company closed in the crypto downturn.',
    ],
  },
  {
    when: '2017 – present',
    start: '2017',
    position: 'Selected commissions',
    about: 'Brand, print, web, illustration and 3D, with several long-term clients',
    points: [
      '[Bodyforming](https://bodyformingsgabcou.com/) website; Badstroke fundraising campaigns; 3D for a Prague agency.',
    ],
  },
];

export const education: Course[] = [
  { when: '2024', end: '2024', subject: 'TypeScript course' },
  { when: '2024', end: '2024', subject: 'JavaScript, Sass and React course' },
  {
    when: '2020 – 2022',
    start: '2020',
    end: '2022',
    subject: 'Intermedia',
    school: 'ART & DESIGN INSTITUT, Prague',
    note: 'left to start working',
  },
  {
    when: '2016 – 2020',
    start: '2016',
    end: '2020',
    subject: 'Promotional Graphics',
    school: 'Secondary School of Applied Arts',
  },
];

export const cvSkills: [string, string[]][] = [
  [
    'Design',
    [
      'Figma',
      'UI/UX',
      'AX design',
      'design systems and tokens',
      'brand identity',
      'typography',
      'print',
      '3D',
    ],
  ],
  [
    'Front end',
    [
      'TypeScript',
      'JavaScript and its libraries',
      'React',
      'Next.js',
      'Astro',
      'Sass',
      'Tailwind CSS',
      'HTML',
      'CSS',
      'accessibility (WCAG)',
    ],
  ],
];

export const spokenLanguages: [string, string][] = [
  ['Czech', 'native'],
  ['English', 'fluent, lived in LA'],
];
