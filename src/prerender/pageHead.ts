import { headOf } from '@/app/head';
import { allViews, isCase, OLD_NAMES, pathOf, type ViewId } from '@/app/routes';
import { animals, TALL_QUERY } from '@/components/game/opening/openingStage';
import { cvFiles, profile } from '@/content/site';
import { fileUrl } from '@/lib/address';
import { SMALL_SCREEN } from '@/lib/env';
import { spriteUrl } from '@/lib/gameSprites';
import { markdownPath } from './caseMarkdown';
import { absolute } from './facts';
import { structuredData } from './structuredData';

const escaped = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const tag = (name: 'meta' | 'link', attributes: Record<string, string>) =>
  `<${name} ${Object.entries(attributes)
    .map(([key, value]) => `${key}="${escaped(value)}"`)
    .join(' ')} />`;

/** The same page for a reader that prefers Markdown or data. */
function alternate(view: ViewId): string[] {
  const link = (type: string, href: string, title: string) =>
    tag('link', { rel: 'alternate', type, href, title });
  if (isCase(view)) return [link('text/markdown', markdownPath(view), 'This case study as Markdown')];
  if (view === 'home') return [link('text/plain', fileUrl('llms.txt'), `${profile.name}, for AI assistants`)];
  if (view === 'cv') return [link('application/json', fileUrl(cvFiles.json), 'CV in JSON Resume format')];
  return [];
}

/**
 * The home page opens with the game's title page, which a script draws. Its largest pictures are asked for ahead of the
 * script, each in the size and the shape that this window is going to need.
 */
function titlePagePictures(): string[] {
  const preload = (href: string, media: string) =>
    tag('link', { rel: 'preload', as: 'image', href, media, fetchpriority: 'high' });
  const small = `(max-width: ${SMALL_SCREEN}px), (max-device-width: ${SMALL_SCREEN}px)`;
  const large = `(min-width: ${SMALL_SCREEN + 1}px) and (min-device-width: ${SMALL_SCREEN + 1}px)`;
  return [
    preload(spriteUrl('floor-tall'), TALL_QUERY),
    preload(spriteUrl('floor-wide'), `not all and ${TALL_QUERY}`),
    ...animals.flatMap((sprite) => [
      preload(spriteUrl(sprite, true), small),
      preload(spriteUrl(sprite, false), large),
    ]),
  ];
}

/** The picture a link to the page is shown with: public/og.jpg for the home page, public/og/<id>.jpg for the rest. */
const preview = (view: ViewId) => absolute(view === 'home' ? '/og.jpg' : `/og/${view}.jpg`);

/** The part of <head> that differs from page to page. */
export function pageHead(view: ViewId): string {
  const { title, description, url } = headOf(view);
  const data = structuredData(view);
  return [
    `<title>${escaped(title)}</title>`,
    tag('meta', { name: 'description', content: description }),
    tag('link', { rel: 'canonical', href: url }),
    ...(view === 'home' ? titlePagePictures() : []),
    ...alternate(view),
    tag('meta', { property: 'og:type', content: isCase(view) ? 'article' : 'website' }),
    tag('meta', { property: 'og:url', content: url }),
    tag('meta', { property: 'og:title', content: title }),
    tag('meta', { property: 'og:description', content: description }),
    tag('meta', { property: 'og:image', content: preview(view) }),
    tag('meta', { property: 'og:image:width', content: '1200' }),
    tag('meta', { property: 'og:image:height', content: '630' }),
    tag('meta', { property: 'og:image:alt', content: title }),
    data && `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

/**
 * A tiny script for the home page. Links used to name a page after the "#", as in /#mwcare; a server never gets to see
 * that part, so the browser turns it into the page's address.
 */
export function oldLinks(): string {
  const names = [...allViews.slice(1).map((view) => [view, view]), ...Object.entries(OLD_NAMES)];
  const addresses = Object.fromEntries(names.map(([name, view = '']) => [name, pathOf(view)]));
  return `<script>
      (function (pages) {
        function follow() {
          var page = pages[location.hash.slice(1)];
          if (page && /^\\/(index\\.html)?$/.test(location.pathname)) location.replace(page + location.search);
        }
        follow();
        addEventListener('hashchange', follow);
      })(${JSON.stringify(addresses)});
    </script>`;
}
