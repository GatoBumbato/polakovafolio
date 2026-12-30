import { linkTo } from './routes';
import { fileUrl } from '@/lib/address';

/** A page of this site is written as "#id"; anything else opens in a new tab. */
export const isPage = (href: string) => href.startsWith('#');

/** Where a link in the content leads: a page of this site, a file of it, or another website. */
export function linkProps(href: string) {
  if (isPage(href)) return { href: linkTo(href.slice(1)) };
  return { href: /^https?:/.test(href) ? href : fileUrl(href), target: '_blank', rel: 'noopener' };
}
