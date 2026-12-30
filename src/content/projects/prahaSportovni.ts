import type { Project } from '../types';

export const prahaSportovni: Project = {
  id: 'praha-sportovni',
  title: 'Praha sportovní',
  summary: 'The City of Prague’s sports directory, front end written by hand.',
  role: ['Front-end Development'],
  category: 'City of Prague',
  location: 'Website live',
  facts: {
    team: 'Design by the client · front end by me',
    timeline: 'One of my first builds at the agency I joined in October 2025',
    tools: 'Front-end code written by hand',
    outcome: 'Live at prahasportovni.cz',
    // The number over the list of venues: 1,413 when it was filmed, 1,417 on 25 December 2026.
    metric: '1,400+ sports venues',
  },
  hero: {
    src: 'praha-sportovni/cover.webp',
    ratio: '16/10',
    alt: 'Home page of Praha sportovní: the white headline “Týden sportu zdarma” and a turquoise button over a background video of a climber on an indoor wall',
  },
  site: 'https://www.prahasportovni.cz/',
  blocks: [
    {
      type: 'text',
      label: 'About',
      paragraphs: [
        'Praha sportovní is the City of Prague’s directory of sports venues, clubs and events. I wrote its front end by hand from the client’s design, at the agency where I work.',
        'A colleague has since taken the site over, so today’s version, shown here, also carries later work that is not mine.',
      ],
    },
    {
      type: 'text',
      label: 'Czech UI',
      paragraphs: [
        'The site is in Czech. “Týden sportu zdarma” is a week of free sport and “Startujeme za” counts down to it. “V celé Praze jsme našli 1413 sportovišť” says that 1,413 sports venues were found across Prague.',
      ],
    },
    {
      type: 'details',
      label: 'Details',
      items: [
        ['Client', 'City of Prague'],
        ['Status', 'Live · since taken over by a colleague'],
        ['Website', 'prahasportovni.cz', 'https://www.prahasportovni.cz/'],
      ],
    },
    {
      type: 'reel',
      src: 'praha-sportovni/desktop-tour.mp4',
      poster: 'praha-sportovni/desktop-tour.webp',
      ratio: '1440/900',
      label:
        'Praha sportovní as it is today: the home page with its background video, the countdown to a week of free sport and the footer, then the list of sports venues with its filters and cards',
    },
    {
      type: 'image',
      src: 'praha-sportovni/venues.webp',
      ratio: '1440/1018',
      alt: 'The list of sports venues: a purple headline with the number of venues found, a row of filters, and the first cards with photos and names',
    },
    {
      type: 'phones',
      items: [
        {
          src: 'praha-sportovni/phone-countdown.webp',
          alt: 'The countdown on a phone: “Startujeme za” with days, hours, minutes and seconds, and under it the turquoise footer with the contact of the City of Prague',
        },
        {
          video: 'praha-sportovni/phone-tour.mp4',
          poster: 'praha-sportovni/phone-tour.webp',
          still: 'praha-sportovni/phone-home.webp',
          label:
            'On a phone: the home page with its background video, down to the countdown and the footer, then the list of sports venues with its filters and first cards',
        },
        {
          src: 'praha-sportovni/phone-venues.webp',
          alt: 'The list of sports venues on a phone: a search field, a link to the map and the first cards, each with a photo and a name',
        },
      ],
    },
  ],
};
