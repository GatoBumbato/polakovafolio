import type { Project } from '../types';

export const bodyforming: Project = {
  id: 'bodyforming',
  title: 'Bodyforming s Gabčou',
  summary: 'Group classes, booked without the spreadsheet.',
  role: ['Sole Designer', 'Brief & Structure', 'UI/UX Design', 'Live Prototype'],
  year: '2026',
  category: 'Fitness instructor',
  location: 'Website live',
  facts: {
    team: 'Solo, for the instructor',
    timeline: '2026 · website live',
    tools: 'Figma · HTML, CSS and JavaScript · Netlify Identity · booking API on Netlify',
    outcome: 'Live at bodyformingsgabcou.com',
    // Prototype on a computer: the schedule, a class, “Rezervovat místo”, the form sent.
    metric: 'a class booked in 4 clicks',
  },
  hero: {
    src: 'bodyforming/cover.webp',
    ratio: '16/10',
    alt: 'Landing page: the white and pink headline over a pool photo of the instructor leading a class, and a “Kam dál” link that leads down to the stickers',
  },
  site: 'https://bodyformingsgabcou.com/',
  prototype: {
    src: 'proto/bf/index.html',
    views: [
      ['Client', ''],
      ['Instructor’s admin', '?role=admin#admin'],
    ],
  },
  blocks: [
    {
      type: 'text',
      label: 'About',
      paragraphs: [
        'A website for Gabča, a Prague fitness instructor who teaches bodyforming, aqua aerobics and a class for seniors, and keeps her bookings in a spreadsheet.',
        'All of it is mine: the brief, the structure, the design and the live prototype.',
      ],
    },
    {
      type: 'text',
      label: 'Czech UI',
      paragraphs: [
        'The site is in Czech. “Rozvrh lekcí” is the class schedule, “Moje rezervace” my bookings, “Kam dál?” asks “Where next?”, “Senioři” leads to the class for seniors and “Ceník” to the prices.',
      ],
    },
    {
      type: 'text',
      label: 'Problem',
      paragraphs: [
        'Every class has a fixed capacity of 14, free cancellation ends 24 hours before it starts, and the seniors’ group can’t be joined online. The site has to be just as clear for seniors on a phone.',
      ],
    },
    {
      type: 'text',
      label: 'Key decisions',
      paragraphs: [
        'Stickers instead of a menu on the home page: five hand-drawn stickers lead to the classes, the schedule and the prices, and the full menu stays one tap away.',
        'The seniors’ class has no booking button. It is a closed group, so its page explains the class instead.',
        'The admin fits on one page: how many clients she has, how full each upcoming class is, and a way to cancel a class with a prepared email to everyone booked. An earlier version split lessons and clients into tabs; now they share one page.',
      ],
    },
    {
      type: 'text',
      label: 'How booking works',
      paragraphs: [
        'On the live website, booking needs an account. Clients sign up with a name, an email address and a password, confirm the email, and their bookings follow them from phone to computer. The accounts run on Netlify Identity.',
        'Booking, cancelling and the admin go through the site’s own API, which runs on Netlify next to the site. One request loads how full each class is, which classes are cancelled and the client’s own bookings; other requests book a place, cancel it or cancel a whole class.',
      ],
    },
    {
      type: 'text',
      label: 'Outcome',
      paragraphs: [
        'The website is live at bodyformingsgabcou.com. The prototype on this page runs the whole flow with fictional clients: booking, My bookings, cancelling and the admin. From the home page to a booked place it takes 4 clicks and 2 fields, a name and a contact.',
      ],
    },
    {
      type: 'text',
      label: 'Client feedback',
      paragraphs: [
        '“Eliška helped me present my work professionally. Now I’m even prouder of what I’ve achieved. Thank you so much.”',
        '— Gabča, fitness instructor (translated from Czech)',
      ],
    },
    {
      type: 'details',
      label: 'Details',
      items: [
        ['Status', 'Website live'],
        ['Website', 'bodyformingsgabcou.com', 'https://bodyformingsgabcou.com/'],
        ['Prototype', 'Open the prototype', 'proto/bf/index.html'],
        [
          'Figma',
          'Tokens, components and stickers (earlier iteration)',
          'https://www.figma.com/design/ieSLQwIEXOLOUyuVWWM4DA',
        ],
      ],
    },
    {
      type: 'reel',
      src: 'bodyforming/booking-tour.mp4',
      poster: 'bodyforming/booking-tour.webp',
      ratio: '1440/900',
      label:
        'Booking a class: from the home page down to the stickers, the calendar sticker opens the schedule, a lesson is picked, a place is booked with a name and an email address, and My bookings shows it — the client is fictional',
    },
    {
      type: 'reel',
      src: 'bodyforming/admin-tour.mp4',
      poster: 'bodyforming/admin-tour.webp',
      ratio: '1440/900',
      label:
        'The instructor’s admin: the number of clients, how full each of the next classes is, the booked clients, then a class cancelled with a prepared message for everyone booked on it — all the clients are invented',
    },
    {
      type: 'phones',
      items: [
        {
          src: 'bodyforming/phone-menu.webp',
          alt: 'The open menu on a phone, white on pink: the classes, weekends at a spa, the schedule, the prices, about me, questions and my bookings, with a link to book at the top',
        },
        {
          video: 'bodyforming/phone-tour.mp4',
          poster: 'bodyforming/phone-tour.webp',
          still: 'bodyforming/phone-seniors.webp',
          label:
            'On a phone: down the home page to the stickers, the seniors sticker tapped to open its page, which is then read',
        },
        {
          src: 'bodyforming/phone-class.webp',
          alt: 'A class on a phone: a drawing of dumbbells and an exercise mat, what the class is, when and where it takes place, and how many of its 14 places are taken',
        },
      ],
    },
  ],
};
