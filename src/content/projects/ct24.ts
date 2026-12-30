import type { Project } from '../types';

/** The files that belong to the audit: its data, the pictures of its Markdown version and the patch. */
const AUDIT = 'work/ct24-accessibility/';

const STATEMENT = 'https://www.ceskatelevize.cz/vse-o-ct/zakony-a-pravidla/pristupnost/';
const GUIDANCE =
  'https://rrtv.gov.cz/files/pdf/Navodny-dokument-F-_-Pristup-k-audiovizualnim-medialnim-sluzbam.pdf';

const AGENTS = 'https://help.openai.com/en/articles/12627856-publishers-and-developers-faq';

/**
 * The accessibility audit of ČT24. Its pictures and its clip are captures of ČT24's own homepage, as it is and with
 * patch.js laid over it; only the marks in red and black are ours.
 */
export const ct24: Project = {
  id: 'ct24-accessibility',
  title: 'ČT24 accessibility audit',
  summary: 'Small fixes that open the news to more readers.',
  description:
    'Self-initiated audit of four public ČT24 pages against WCAG 2.2 AA: 12 findings, and the fixes laid over the live homepage without a redesign. Not affiliated with Česká televize.',
  markdown: 'case-study.md',
  role: ['Accessibility Audit', 'Front-end Fixes'],
  year: '2026',
  date: '2026-12-25',
  topics: ['Web accessibility', 'WCAG 2.2', 'Semantic HTML'],
  category: 'Czech public news',
  location: 'Self-initiated · Fixes on the live page',
  facts: {
    team: 'Solo, with Claude Code',
    // Once every finding is confirmed by hand: 'About an hour: first pass with Claude Code, findings verified by hand'.
    timeline: 'About an hour for the audit: first pass with Claude Code, 25 December 2026',
    tools: 'Keyboard, axe-core, Chrome, Claude Code',
    outcome: '12 findings, and the homepage fixed without a redesign',
    // data/axe-ct24-homepage.json, 1280 px
    metric: 'axe errors on the homepage: 26 before, 0 after',
  },
  hero: {
    src: 'ct24/hero.webp',
    file: 'images/homepage-before-and-after.jpg',
    ratio: '16/10',
    alt: 'The top of the ČT24 homepage, the left half as it is and the right half with the fixes. The layout, the colours and the order are the same; the text on the right is a little larger',
  },
  compare: {
    before: 'ct24/page-before.webp',
    after: 'ct24/page-after.webp',
    label: 'The ČT24 homepage before and after the fixes: move the line between them',
  },
  blocks: [
    {
      type: 'text',
      label: 'In short',
      paragraphs: [
        'An independent accessibility audit of ČT24, the news website of Czech Television. I looked for what stops people who use a keyboard or a screen reader, sorted it by how much it stops them, and laid the fixes over ČT’s own homepage.',
        'People who have read the same page for years know where everything is. So nothing moves: the colours, the type, the layout and the order stay ČT’s own, and only what did not work has changed.',
      ],
    },
    {
      type: 'section',
      label: 'The result',
      parts: [
        {
          type: 'table',
          label: 'The live homepage before and after the fixes',
          head: ['On the live homepage', 'Before', 'After'],
          rows: [
            ['axe errors at 1280 px', '26', '0'],
            ['axe errors at 390 px', '22', '0'],
            ['Key presses to the first story', '17', '3'],
            ['The switch in “Nejčtenější” from the keyboard', 'no', 'yes'],
          ],
        },
        'No errors in axe does not mean no barriers. It leaves 19 contrasts for a person to check, and it noticed neither the switch nor the missing way past the menu.',
        `axe-core 4.14.1 against WCAG 2.2 AA, 25 December 2026. The fixes were only in my browser, so ČT24 itself is as it was. [The whole patch](${AUDIT}patch.js) has about a hundred lines; pasted into the browser’s console on ČT24, it shows the same page. [Raw results](${AUDIT}data/axe-ct24-homepage.json).`,
      ],
    },
    {
      type: 'section',
      label: '1. A switch the keyboard skips',
      parts: [
        {
          type: 'rows',
          items: [
            [
              'Problem',
              'In “Nejčtenější” (most read) the choice between 24 hours and 7 days reacts only to a mouse. Tab goes straight past it.',
            ],
            [
              'Fix',
              'In the code the switch becomes a set of tabs: one stop for Tab, arrow keys between the two periods, and a screen reader says which one is selected.',
            ],
            [
              'Design',
              'Unchanged. ČT’s stylesheet already has a focus ring for this switch. It never showed, because nothing could reach it.',
            ],
          ],
        },
      ],
    },
    {
      type: 'reel',
      src: 'ct24/poster.mp4',
      file: 'images/keyboard-on-ct24.mp4',
      poster: 'ct24/cover.webp',
      ratio: '16/10',
      label:
        'The “Nejčtenější” block on ČT24 from the keyboard. Before the fix, Tab jumps over the switch. After it, the switch takes the focus and the arrow key changes the period',
      caption:
        'ČT24’s own page, key by key. Photos are blurred because they belong to news agencies. 12 seconds, no sound.',
    },
    {
      type: 'section',
      label: '2. No way past the menu',
      parts: [
        {
          type: 'rows',
          items: [
            [
              'Problem',
              'From the keyboard there are 16 stops in the header before the first story, on every visit.',
            ],
            [
              'Fix',
              'One link, “Přeskočit na obsah” (skip to content). It stays out of sight until the first press of Tab.',
            ],
            ['Result', 'The first story is 3 key presses away instead of 17.'],
          ],
        },
      ],
    },
    {
      type: 'pair',
      first: {
        src: 'ct24/skip-before.webp',
        file: 'images/skip-link-before.jpg',
        ratio: '16/5',
        alt: 'The ČT24 header after the first press of Tab: the focus is on the logo',
        caption: 'Before: the first press of Tab lands on the logo.',
      },
      second: {
        src: 'ct24/skip-after.webp',
        file: 'images/skip-link-after.jpg',
        ratio: '16/5',
        alt: 'The same header with the fix: a white link “Přeskočit na obsah” has appeared beside the logo',
        caption: 'After: it offers the way to the content.',
      },
    },
    {
      type: 'section',
      label: '3. Controls without a name',
      parts: [
        {
          type: 'rows',
          items: [
            [
              'Problem',
              'A screen reader announces the arrows of the video and story strips only as “button” and leaves people to guess what they do.',
            ],
            [
              'Fix',
              'Every arrow has a name, such as “Další videa” (more videos). On the screen nothing changes.',
            ],
            [
              'Still open',
              'The two date filters in the live feed and the photo button in articles need a name too.',
            ],
          ],
        },
        {
          type: 'code',
          label: 'The markup of the arrow, before and after',
          text: `<!-- before: “button” -->
<button type="button">…</button>

<!-- after: “Další videa, button” -->
<button type="button" aria-label="Další videa">…</button>`,
        },
        {
          type: 'figure',
          src: 'ct24/arrow.webp',
          file: 'images/arrow.jpg',
          ratio: '16/10',
          width: 460,
          alt: 'The arrow of the video strip on ČT24 with the keyboard focus on it',
          caption: 'The arrow in question. It has a focus ring, but no name.',
        },
      ],
    },
    {
      type: 'section',
      label: '4. Text that is hard to read',
      parts: [
        {
          type: 'rows',
          items: [
            [
              'Contrast',
              'The numbers in “Nejčtenější” go from 1.65:1 to 3.06:1, where large text needs 3:1. The red “SLEDOVAT” goes from 4.24:1 to 4.58:1, where text needs 4.5:1. Both keep their hue.',
            ],
            [
              'Size',
              'Every text is 12.5% larger, so the proportions between them stay. No rule asks for it; it is there for older readers.',
            ],
            ['Layout', 'Everything stays in its place. Some headlines take one more line.'],
          ],
        },
      ],
    },
    {
      type: 'pair',
      first: {
        src: 'ct24/type-before.webp',
        file: 'images/type-before.jpg',
        ratio: '16/10',
        alt: 'A part of the “Nejčtenější” block as it is, with pale numbers beside the headlines',
        caption: 'Before',
      },
      second: {
        src: 'ct24/type-after.webp',
        file: 'images/type-after.jpg',
        ratio: '16/10',
        alt: 'The same part with the fixes: the headlines are a little larger and the numbers darker',
        caption: 'After',
      },
    },
    {
      type: 'section',
      label: '5. Order in the code',
      parts: [
        'Nothing of this shows on the screen. It is what a screen reader, voice control and a search engine work with.',
        {
          type: 'rows',
          items: [
            [
              'Link to the live feed',
              'An icon with nothing to read out is now “Právě se děje, celý přenos” (happening now, the whole feed) (2.4.4).',
            ],
            [
              'Video teasers',
              'Each had a play button inside a link. The whole teaser is the link, so the button is now a picture (4.1.2).',
            ],
            [
              'Main heading',
              'The page had one, but hidden from everyone. Now a screen reader finds it (1.3.1).',
            ],
            [
              'Menu buttons',
              'Their names now contain the word that is on them, so voice control can find them (2.5.3).',
            ],
            [
              'Lists of authors',
              'The commas between the names stood loose inside the list. Now the stylesheet draws them (1.3.1).',
            ],
            [
              'Stories, not fixed yet',
              'The homepage has 79 story headlines, each a heading inside a link, so a screen reader can jump between them. Not one story is marked as an article or a list item.',
            ],
          ],
        },
      ],
    },
    {
      type: 'section',
      label: 'Where ČT stands with the law',
      parts: [
        `[ČT’s own statement](${STATEMENT}) commits its websites and apps to Act No. 424/2023 Coll., which brought the European Accessibility Act into Czech law, and to WCAG 2.1 AA. It calls them partly compliant and says openly what is not done yet. The regulator’s [guidance for audiovisual media](${GUIDANCE}) is public too.`,
        {
          type: 'rows',
          items: [
            [
              'On its list, fixed above',
              'Widgets that a keyboard cannot use (2.1.1) and a menu that cannot be skipped (2.4.1).',
            ],
            [
              'Not on its list yet',
              'Controls without a name (4.1.2), weak contrast (1.4.3) and focus that gets lost (2.4.3).',
            ],
            [
              'What comes next',
              'The broadcasting regulator’s guidance already works with WCAG 2.2, so that is what I measured against.',
            ],
          ],
        },
      ],
    },
    {
      type: 'section',
      label: 'What AI agents can read',
      parts: [
        'An agent or a search engine reads the HTML, not the picture. This is what it gets from the same four pages.',
        {
          type: 'rows',
          items: [
            [
              'Already good',
              'All the text is there without JavaScript. Nothing is blocked for robots, there are 11 sitemaps and an RSS feed, and articles carry their headline, dates, author and photo credit as data.',
            ],
            [
              'Captions as text',
              'Videos have captions, but only inside the player. Printed under the video, what is said could be found, quoted and read by everyone.',
            ],
            [
              'Who is speaking',
              'The homepage has no structured data. The type NewsMediaOrganization, with a link to the Code of Czech Television, would tell a machine who stands behind the news and by what rules.',
            ],
            [
              'Small repairs',
              'Article descriptions contain a literal “&nbsp;” between words, the news agency ČTK is marked as a person, and the live feed has no structured data.',
            ],
            [
              'Weight',
              'Between 396 and 648 kB of HTML carry 2 to 17 thousand characters of text. A plain text version of each article would do.',
            ],
          ],
        },
        `An agent that clicks through a page goes by the same names and roles as a screen reader; [OpenAI says so of its own](${AGENTS}). So the fixes above help both. [Raw numbers](${AUDIT}data/agents-ct24.json).`,
      ],
    },
    {
      type: 'section',
      label: 'What I would do next',
      parts: [
        'In this order. It is my judgement of what each step changes for a reader. ČT24 runs on Next.js, so the fixes belong in its React components, where one change reaches every page.',
        {
          type: 'table',
          label: 'What I would do next, the most important first',
          head: ['Step', 'Who gains', 'Today'],
          rows: [
            [
              '1. Put the fixes on the homepage',
              'Readers on a keyboard or a screen reader',
              'Patch ready, to be checked with a real screen reader',
            ],
            [
              '2. Do the same in the live feed and in articles: names, focus after a date is chosen, contrast in the calendar',
              'The same readers',
              'Found, not fixed',
            ],
            [
              '3. Print the captions as text under every video',
              'Deaf readers, search, AI agents',
              'Captions only in the player',
            ],
            [
              '4. Try it with people: a keyboard, a screen reader, a reader over 65',
              'ČT, before it builds more',
              'Five sessions planned, none held',
            ],
            [
              '5. Move the new sizes and colours into the design tokens, and mark each story as an article',
              'Every page at once',
              'Sizes and colours only in the patch',
            ],
            [
              '6. Bring the accessibility statement up to date',
              'Readers and the regulator',
              'Three criteria are not on it',
            ],
            [
              '7. Say who publishes the news in structured data, live feed included',
              'Search and AI agents',
              'Missing',
            ],
            [
              '8. Run axe and a short keyboard script on every release',
              'Everyone, from then on',
              'The statement speaks of audits before launches and larger changes',
            ],
          ],
        },
      ],
    },
    {
      type: 'more',
      label: 'The full audit',
      items: [
        {
          title: 'All 12 findings',
          parts: [
            'Seven of them are on the homepage, and the patch fixes those. The other five are in the live feed and in articles.',
            'Severity is my judgement of the impact on readers in context; axe rates unnamed buttons (A02) as critical.',
            {
              type: 'table',
              label: 'All 12 findings',
              head: ['ID', 'Finding', 'WCAG', 'Severity', 'Patch'],
              rows: [
                [
                  'A01',
                  `The “Most read” switch between 24 hours and 7 days cannot be reached with the keyboard. ČT’s [accessibility statement](${STATEMENT}) already lists keyboard issues in some of ČT24’s widgets`,
                  '2.1.1 Keyboard',
                  'Serious',
                  'Fixed',
                ],
                [
                  'A02',
                  'Carousel arrows and the article photo button have no accessible name',
                  '4.1.2 Name, Role, Value',
                  'Serious',
                  'Arrows fixed',
                ],
                [
                  'A03',
                  'No skip link: 16 header stops come before the first control in the content. ČT’s statement lists it too',
                  '2.4.1 Bypass Blocks',
                  'Serious',
                  'Fixed',
                ],
                [
                  'A04',
                  'The two date filters are text fields without an accessible name',
                  '4.1.2 Name, Role, Value',
                  'Moderate',
                  'Live feed',
                ],
                [
                  'A05',
                  'The focused day in the calendar is 1.59:1, where text needs 4.5:1',
                  '1.4.3 Contrast (Minimum)',
                  'Moderate',
                  'Live feed',
                ],
                [
                  'A06',
                  'After a date is chosen, focus returns to the start of the page',
                  '2.4.3 Focus Order',
                  'Moderate',
                  'Live feed',
                ],
                [
                  'A07',
                  'Video teasers place a “Play” button inside a link',
                  '4.1.2 Name, Role, Value',
                  'Moderate',
                  'Fixed',
                ],
                [
                  'A08',
                  'The arrow link to the live feed has no accessible name',
                  '2.4.4 Link Purpose (In Context)',
                  'Moderate',
                  'Fixed',
                ],
                [
                  'A09',
                  'Embedded social posts carry only a generic title, such as “fb:post Facebook Social Plugin”',
                  '4.1.2 Name, Role, Value',
                  'Moderate',
                  'Articles',
                ],
                [
                  'A10',
                  'Ranking numerals are 1.65:1, where large text needs 3:1',
                  '1.4.3 Contrast (Minimum)',
                  'Minor',
                  'Fixed',
                ],
                [
                  'A11',
                  'The homepage has a level 1 heading in its code but hides it from everyone, screen readers included',
                  '1.3.1 Info and Relationships',
                  'Minor',
                  'Fixed',
                ],
                [
                  'A12',
                  'The button that clears a chosen date is announced as “Close”, in English',
                  '2.4.6 Headings and Labels',
                  'Minor',
                  'Live feed',
                ],
              ],
            },
            `The full table with evidence, affected readers and effort is in [findings.csv](${AUDIT}findings.csv) and [findings.md](${AUDIT}findings.md).`,
          ],
        },
        {
          title: 'What works well on ČT24',
          parts: [
            {
              type: 'rows',
              items: [
                ['Focus is visible', 'Every one of the 16 stops in the header shows a clear ring.'],
                [
                  'The video player is in good shape',
                  'Controls are named in Czech, pause works from the keyboard, and the tested video offers captions and an audio track for blind viewers.',
                ],
                [
                  'The calendar works with arrow keys',
                  'A date can be chosen and the feed filtered without a mouse.',
                ],
                [
                  'The structure is solid',
                  'Pages use landmarks, lists and named regions, and the article, live feed and video pages each have one clear main heading.',
                ],
                ['Zoom holds up', 'At the equivalent of 200% the homepage turns into one readable column.'],
              ],
            },
          ],
        },
        {
          title: 'What is not covered yet',
          parts: [
            {
              type: 'rows',
              items: [
                [
                  'A real screen reader',
                  'The accessibility tree shows what a screen reader receives, not how it feels to use.',
                ],
                [
                  'The cookie banner, a real phone, 400% zoom, text spacing and reduced motion',
                  'Left for the next pass.',
                ],
                [
                  'People',
                  `No sessions have taken place. The plan is five people, 45 minutes each: two who use only a keyboard, two who use a screen reader and one reader over 65.`,
                ],
              ],
            },
            `The switch comes first, because arrow keys in tabs are less obvious than two buttons. [The full plan](${AUDIT}user-testing-plan.md).`,
          ],
        },
        {
          title: 'How it was checked',
          parts: [
            'Four public pages on 25 December 2026: the [homepage](https://ct24.ceskatelevize.cz/), an [article](https://ct24.ceskatelevize.cz/clanek/domaci/v-kurecich-prsnich-rizcich-z-penny-se-nasla-salmonela-380723), the [live feed](https://ct24.ceskatelevize.cz/textovy-prenos/prave-se-deje-380) and a [video page](https://ct24.ceskatelevize.cz/video/otevrena-dilna-pomaha-zdarma-opravit-vyrazene-zbozi-263351).',
            {
              type: 'rows',
              items: [
                [
                  'Keyboard',
                  'The header, the live feed’s filters, the “Most read” block and the video player.',
                ],
                [
                  'Structure',
                  'The accessibility tree of each page, which is what the browser passes to a screen reader.',
                ],
                ['Zoom', 'The homepage at 640 px, which matches a 1280 px window at 200%.'],
                ['Contrast', 'Calculated from the colours in the page’s own styles.'],
                ['Automated checks', 'axe-core 4.14.1 on all four live pages, at 1280 px and at 390 px.'],
              ],
            },
          ],
        },
        {
          title: 'What axe reports on all four pages',
          parts: [
            {
              type: 'table',
              label: 'What axe reports on the live pages, in elements',
              head: ['Page', 'Critical, 1280 px', 'Serious, 1280 px', 'Critical, 390 px', 'Serious, 390 px'],
              rows: [
                ['Homepage', '4', '22', '0', '21'],
                ['Article', '4', '4', '0', '4'],
                ['Live feed', '6', '4', '2', '4'],
                ['Video page', '5', '3', '1', '3'],
              ],
            },
            `Nothing moderate or minor. The first run, before the fixes; the homepage changes during the day, and with it the count of its lists of authors. [Raw results](${AUDIT}data/axe-ct24-live.json).`,
          ],
        },
        {
          title: 'How it would live in ČT’s design system',
          parts: [
            {
              type: 'table',
              label: 'Design system layers',
              head: ['Layer', 'Change', 'Findings it covers'],
              rows: [
                ['Tokens', 'Type sizes, darker numeral, focused day', 'A05, A10'],
                [
                  'Components',
                  'Tabs, icon button with a required label, date field, embed wrapper, video teaser',
                  'A01, A02, A04, A06, A07, A09, A12',
                ],
                ['Page layout', 'Skip link, level 1 heading, one link to the live feed', 'A03, A08, A11'],
                [
                  'Checks',
                  'axe on every component in CI, plus a short keyboard script for each release',
                  'All',
                ],
              ],
            },
          ],
        },
        {
          title: 'Working with Claude Code',
          parts: [
            'I wrote the brief: the scope, the rules, what counts as evidence and what must never be invented. Claude Code checked the live pages in a browser, wrote the patch and drafted this text. I own the result.',
            'Speed is useful because it moves the start. A team can walk into its first meeting with a list of likely problems, evidence for each and something to click on. The time saved can go to people who use the site every day.',
            'It does not replace them. AI found a switch that the keyboard skips. It cannot say whether a reader would miss that switch, or what they would rather have there. Finding that out, and looking for what a team needs next, is the part of the work I want to do.',
          ],
        },
      ],
    },
    {
      type: 'text',
      label: 'Status',
      paragraphs: [
        'A first pass over public pages as they were on 25 December 2026. Claude Code ran the checks; a real screen reader and people have not tried the fixes yet. Self-initiated, not commissioned by or affiliated with Česká televize.',
      ],
    },
    {
      type: 'details',
      label: 'Details',
      items: [
        ['Status', 'Self-initiated · first pass, 25 December 2026'],
        ['The patch', 'patch.js', `${AUDIT}patch.js`],
        ['All findings', 'findings.csv', `${AUDIT}findings.csv`],
        ['Markdown version', 'case-study.md', `${AUDIT}case-study.md`],
      ],
    },
  ],
};
