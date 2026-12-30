# Eliška Poláková — Portfolio

Product Designer and Design Engineer in Prague.

**Live:** https://polakovafolio.com

A portfolio built with React, TypeScript, Vite and Sass. No UI library: every component and style is written for this
site. Every page is also written out as plain HTML, so people, search engines and AI assistants all read the same text
(see [Pages and machines](#pages-and-machines)).

## Getting started

Requires Node 22 or newer (24 is used here).

```sh
npm install
npm run dev       # development server
npm run build     # type-check, build and prerender to dist/
npm run preview   # serve the build locally
npm test          # unit tests
```

| Script                | What it does                                                                     |
| --------------------- | -------------------------------------------------------------------------------- |
| `npm run lint`        | ESLint, Stylelint, the token check and Prettier                                  |
| `npm run lint:tokens` | Fails if a design value is written outside the tokens (see [Styles](#styles))    |
| `npm run format`      | Formats the code with Prettier                                                   |
| `npm run media`       | Writes the small and preview variants of the project media (see [Media](#media)) |

## Structure

```text
src/
  App.tsx              the page shell
  app/                 addresses, page changes, boot, game launcher, unlocked case state
  pages/               one component per address
  components/
    about/  cv/        the sections of the About page and of the CV
    case/              hero/, blocks/, parts/, prototype/, next/
    game/              MouseGame; hooks/, opening/, scene/, hud/
    home/  work/       the home page and the list of work
    layout/            header, footer, loader, cursor, page head
    media/  ui/        pictures and clips; small shared pieces
  hooks/  lib/         shared hooks; plain functions
  content/             texts and data; projects/ has one file per case study
  styles/              tokens.scss, _media.scss, base.scss
  prerender/           the pages as static HTML and the files for machines
  assets/              project media and game pictures
public/                prototypes, the ČT24 audit files, the encrypted case, the CV, sharing pictures
scripts/               prerendering, token check, media variants
```

A component and its stylesheet share a name and sit side by side. How the layers fit together and where to change
what: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). How to work on it together: [CONTRIBUTING.md](CONTRIBUTING.md).

## Content

All text lives in `src/content`: one file for each case study in `projects/`,
the CV in `cv.ts`, the rest of the site's copy in `site.ts`. A case study is a list of typed blocks (`text`, `section`,
`table`, `details`, `image`, `pair`, `reel`, `phones`, `more`), so a new section is a new entry in the data rather than
new markup. What belongs to a case but would bury it goes into `more`: it is on the page, folded.

- **Every case opens with the same five facts:** Role, Team, Timeline, Tools and Outcome. The outcome ends with one number
  (`facts.metric`), which the project's tile shows too. It is always a number that can be counted again on the work itself,
  and the comment next to it says how.
- **What is said in several places is written once,** in `profile` in `site.ts`: the notice period, the year I started in
  front end, the place and the kind of work.
- **A fact that is not known yet** is written as `[…]`, such as a missing year. It is left out of the site, and
  `npm run build` lists it.
- **The order of the projects** is `projectOrder` in `site.ts`. `?focus=engineer` and `?focus=designer` show the same
  projects in another order and change one line of the introduction, so one link can lead with the code and another with
  the design.

The ČT24 audit shows ČT's own homepage, never a redesign of it: every picture is a capture of the live page, as it is or
with `public/work/ct24-accessibility/patch.js` laid over it. The photos in the captures are blurred, because they belong
to news agencies. Anything new to show starts in the patch and is captured again.

The audit calls itself a first pass until its findings are confirmed by hand. The last column of
`public/work/ct24-accessibility/findings.csv` and `findings.md` is for that; once it is filled in, change the timeline in
`projects/ct24.ts` to the wording in the comment there.

## Pages and machines

Each page has an address of its own: `/`, `/work/`, `/about/`, `/cv/` and `/work/<project>/`. `npm run build` ends with
`scripts/prerender.mjs`, which renders each of them to an HTML file with its whole text, headings, links and
descriptions of the pictures, and with a title, a description and a preview picture of its own (`public/og/<page>.jpg`,
1200 × 630). The app then takes the page over; where it can't start, the plain page stays.

The same content is written out for programs:

| File                          | What it is                                                        |
| ----------------------------- | ----------------------------------------------------------------- |
| `/llms.txt`                   | Who I am and where everything is, for AI assistants               |
| `/work/<project>.md`          | Each case study as Markdown (ČT24: `case-study.md` in its folder) |
| `/resume.json`                | The CV in the [JSON Resume](https://jsonresume.org) format        |
| `/sitemap.xml`, `/robots.txt` | Every page; every crawler is welcome                              |
| JSON-LD in the pages          | Person and WebSite on the home page, CreativeWork on a case study |

The structured data is typed with `schema-dts`, so a property that schema.org does not know fails the type check.

Links from the time when a page was named after the `#` (`/#mwcare`) are followed by a tiny script on the home page, and
`vercel.json` leads from old addresses to the present ones. Served from a folder rather than from the root of a
domain, as in a preview, the site falls back to `#` links itself (`src/lib/address.ts`).

## Styles

- **One source of values.** `src/styles/tokens.scss` holds every colour, type size, space, duration, easing, shadow and
  layer as a CSS custom property. Breakpoints are Sass variables in `_media.scss`, because custom properties cannot be
  used in media queries.
- **Design values are tokens.** Colours, durations, easings, layers and type settings are refused anywhere else; a
  layout measure may stay in its component, but only once. `npm run lint:tokens` enforces this. 0, 1, 2 (halving and doubling), 1em, 100% and
  grid line numbers are structural and exempt.
- **BEM class names**, one block per component (`.project-tile`, `.project-tile__caption`, `.project-tile--wide`).
  State classes start with `is-` (`.is-revealed`, `.is-active`).
- **One typeface at one weight** (Geist 600), self-hosted with Fontsource; JetBrains Mono only for code.
- **One button:** the red pill, `pill-button` in `_media.scss`. Everything else that can be pressed is a word.
- **One arrow:** `<Arrow>`, the one drawn for LUSQ: up and to the right, wherever it leads. There are no arrows in the text.

## Media

Project media is sorted by project in `src/assets/projects/<project>/` and named after what it shows
(`phone-home.webp`, `desktop-tour.mp4`). Vite fingerprints every file, so it can be cached for good.

| File                                | Use                                                                           |
| ----------------------------------- | ----------------------------------------------------------------------------- |
| `name.webp`                         | Screenshot or still                                                           |
| `name.mp4` + `name.webp`            | Looping clip and its poster                                                   |
| `name.small.webp`, `name.small.mp4` | Lighter variant for phone-sized screens, picked by `mediaUrl()`               |
| `name.preview.webp`                 | 16 px preview, inlined into the bundle as the first stage of the pixel reveal |
| `name.svg`                          | Vector twin of `name.webp`, shown once the picture is revealed (`sharpUrl()`) |

After adding or replacing media, run `npm run media` to write the variants (clips need `ffmpeg` and `ffprobe`).
Desktop clips are 1920 × 1200 H.264, phone clips 780 px wide.

A picture whose hairlines must not change weight with the size it is shown at (the Instagram slides of Poste Lente) has
a vector twin: the slides are embedded pictures, the rules are lines with a non-scaling one-pixel stroke.

## How it behaves

- **Page changes** happen in place. Instead of a fade, the text on screen shuffles for a quarter of a second and the next
  page settles in a few steps (`lib/textShuffle.ts`).
- **Pictures** arrive in big pixels and sharpen in Fibonacci steps when they come into view (`PixelImage`).
- **Clips** buffer ahead, play muted while in view and keep a pause chosen by the reader (`useLoopingVideo`). With
  reduced motion nothing plays by itself.
- **Next project:** a case ends with the next one's hero, pinned under the header; scrolling on fills a bar and opens
  it in place (`useNextProjectRunway`).
- **Prototypes** lie on the case's hero picture on a desktop and open over the whole screen on a phone. They run on
  invented data and send nothing anywhere.
- **The home page opens with a game** of hide-and-seek: its title page is the first screen (`HomeGame`), with the statement
  showing under it. It holds nobody up. Whoever scrolls is at the work; whoever presses the button plays, and the game
  grows out of that very picture. A script draws it, so the plain HTML of the page starts with the statement. The game
  also opens from the link at the foot of every page and from `/?game=1`; that address no longer opens it for a visitor
  who has skipped it (`src/app/game.ts`).
- **On the title page** every thing is a picture of its own that answers a click (`game/opening/Toy.tsx`).
- **Before and after:** the opening picture of a case can be halved, with a line to drag between the two (`CompareSlider`).
- **The case under NDA** is not in the code: it sits in `public/locked/saas.json`, encrypted with AES-256-GCM under a
  key derived from an access code (PBKDF2-SHA256). The code is given in interviews and is not part of this repository.

## Deployment

Hosted on Vercel, connected to this repository: every branch gets a preview and `main` is the live site.
`npm run build` writes static files to `dist/`; headers and redirects are in `vercel.json`. GitHub Actions runs the type
check, the linters, the tests and the build on every push.

## Rights

© 2026 Eliška Poláková. All rights reserved. Client names, screenshots and brand assets belong to their owners.
