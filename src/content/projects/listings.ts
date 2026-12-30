import type { Listing } from '../types';

export const listings: Record<string, Listing> = {
  'ct24-accessibility': {
    cover: 'ct24/cover.webp',
    category: 'Accessibility, Design system, AI',
    name: 'ČT24 — Accessibility Audit',
    status: 'Self-initiated audit',
    wideClip: { video: 'ct24/poster.mp4', still: 'ct24/cover.webp' },
  },
  'praha-sportovni': {
    cover: 'praha-sportovni/cover.webp',
    category: 'Front end',
    name: 'Praha sportovní — City Sports Directory',
    status: 'Website live',
    wideClip: { video: 'praha-sportovni/desktop-tour.mp4', still: 'praha-sportovni/desktop-tour.webp' },
    phoneClip: {
      video: 'praha-sportovni/phone-tour.mp4',
      poster: 'praha-sportovni/phone-tour.webp',
      still: 'praha-sportovni/phone-home.webp',
    },
  },
  bodyforming: {
    cover: 'bodyforming/cover.webp',
    category: 'UX, UI, Prototyping',
    name: 'Bodyforming s Gabčou — Class Booking',
    status: 'Website live',
    wideClip: { video: 'bodyforming/booking-tour.mp4', still: 'bodyforming/booking-tour.webp' },
    phoneClip: {
      video: 'bodyforming/phone-tour.mp4',
      poster: 'bodyforming/phone-tour.webp',
      still: 'bodyforming/phone-seniors.webp',
    },
  },
  lusq: {
    cover: 'lusq/cover.webp',
    category: 'UX, UI, Prototyping',
    name: 'LUSQ — Investment Flats Website',
    status: 'Competition proposal',
    wideClip: { video: 'lusq/desktop-tour.mp4', still: 'lusq/desktop-tour.webp' },
    phoneClip: {
      video: 'lusq/phone-tour.mp4',
      poster: 'lusq/phone-tour.webp',
      still: 'lusq/phone-story.webp',
    },
  },
  'poste-lente': {
    cover: 'poste-lente/cover.webp',
    category: 'Design, Development, Instagram',
    name: 'Poste Lente — Letter Kit Shop and Campaign',
    status: 'Portfolio project',
    phoneClip: {
      video: 'poste-lente/phone-tour.mp4',
      poster: 'poste-lente/phone-tour.webp',
      still: 'poste-lente/phone-instagram.webp',
    },
  },
  mwcare: {
    cover: 'mwcare/cover.webp',
    category: 'UX, UI, Front end',
    name: 'MWCare Platform — Telemedicine Website',
    status: 'Website live',
    wideClip: { video: 'mwcare/desktop-tour.mp4', still: 'mwcare/desktop-tour.webp' },
    phoneClip: {
      video: 'mwcare/phone-tour.mp4',
      poster: 'mwcare/phone-tour.webp',
      still: 'mwcare/phone-home.webp',
    },
  },
};
