import { useLayoutEffect, useRef } from 'react';
import { linkTo, type PageId, type ViewId } from '@/app/routes';
import { Arrow } from '@/components/ui/Arrow';
import { cvFiles, profile } from '@/content/site';
import { fileUrl } from '@/lib/address';
import { setHeaderHeight } from '@/lib/layout';
import './SiteHeader.scss';

export function SiteHeader({ view }: { view: ViewId }) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const header = ref.current;
    if (!header) return;
    const measure = () => setHeaderHeight(header.offsetHeight);
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(header);
    return () => resize.disconnect();
  }, []);

  const link = (page: PageId) => ({
    href: linkTo(page),
    'aria-current': view === page ? ('page' as const) : undefined,
  });

  return (
    <header ref={ref} className="site-header gutter">
      <a className="site-header__brand" href={linkTo('home')}>
        {profile.name}
      </a>{' '}
      <nav className="site-header__nav" aria-label="Main">
        <a {...link('work')}>Work</a>, <a {...link('about')}>About</a>, <a href="#contact">Contact</a>,{' '}
        <a {...link('cv')}>CV</a>
      </nav>
      <div className="site-header__actions">
        <a className="site-header__talk" href="#contact">
          Let’s talk
        </a>
        {view === 'home' && (
          <a className="site-header__cv" href={fileUrl(cvFiles.pdf)} download>
            Download CV <Arrow />
          </a>
        )}
      </div>
    </header>
  );
}
