/** The pages are also written out as plain HTML when the site is built (src/prerender), and there is no window there. */
export const isPrerender: boolean = import.meta.env.SSR;

const matches = (query: string) => !isPrerender && matchMedia(query).matches;

/** Read once at start-up: the site does not adapt these on the fly. */
export const prefersReducedMotion = matches('(prefers-reduced-motion: reduce)');

/** A phone-sized screen gets the lighter variant of a picture or clip, where one exists. */
export const SMALL_SCREEN = 700;
export const isSmallScreen = !isPrerender && Math.min(innerWidth, screen.width || innerWidth) <= SMALL_SCREEN;

export const hasFinePointer = matches('(hover: hover) and (pointer: fine)');

export const hasCoarsePointer = matches('(hover: none), (pointer: coarse)');

export const DESKTOP_QUERY = '(min-width: 768px)';
