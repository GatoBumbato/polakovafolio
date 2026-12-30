import { isPrerender } from './env';

const script = import.meta.url;

/**
 * At the root of a domain every page has an address of its own, such as /work/mwcare. Served from a folder, as in a
 * preview, the site is one file and only the part after the "#" changes.
 */
export const hasAddresses = isPrerender || import.meta.env.DEV || new URL('../', script).pathname === '/';

/** The URL of a file from the public folder; a relative one would not reach it from a page deeper in the site. */
export const fileUrl = (path: string) => (hasAddresses ? `/${path}` : path);
