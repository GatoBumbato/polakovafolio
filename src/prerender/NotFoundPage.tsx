import { linkTo } from '@/app/routes';
import { PageHead } from '@/components/layout/PageHead';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

/** What the host answers with for an address that leads nowhere. It runs no script. */
export function NotFoundPage() {
  return (
    <>
      <SiteHeader view="404" />
      <main className="view is-ready">
        <PageHead title="Not found" line="There is no page at this address." />
        <p className="text-heading gutter">
          <a href={linkTo('home')}>Home</a>, <a href={linkTo('work')}>Work</a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
