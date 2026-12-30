import { linkTo } from '@/app/routes';
import { focusIntro } from '@/content/site';
import { focus } from '@/lib/focus';
import './HomeIntro.scss';

export function HomeIntro() {
  return (
    <section className="home-intro gutter" aria-label="Introduction">
      <p className="text-heading">
        I design the product and build its front end.{' '}
        <span className="muted">
          {focus ? (
            focusIntro[focus]
          ) : (
            <>
              Live: <a href={linkTo('mwcare')}>a telemedicine website</a> and the front end of{' '}
              <a href={linkTo('praha-sportovni')}>Prague’s sports directory</a>. Under NDA:{' '}
              <a href={linkTo('mega-project')}>an enterprise SaaS</a>.
            </>
          )}
        </span>
      </p>
    </section>
  );
}
