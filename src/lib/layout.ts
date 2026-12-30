let headerHeight = 76;

/** The sticky header's height, kept in sync by SiteHeader and exposed to CSS as --header-height. */
export function setHeaderHeight(height: number) {
  headerHeight = height || headerHeight;
  document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
}

export const getHeaderHeight = () => headerHeight;
