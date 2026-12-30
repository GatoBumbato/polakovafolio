import { LineMask } from '@/components/ui/LineMask';
import { profile } from '@/content/site';
import './HomeHero.scss';

const sentence = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;

export function HomeHero() {
  return (
    <section className="home-hero gutter" aria-labelledby="hero-title">
      <h1 id="hero-title" className="text-display home-hero__title" tabIndex={-1}>
        <LineMask>Design that compiles</LineMask>{' '}
        <LineMask className="muted">
          Product Designer and Design Engineer in Prague, remote since 2022.
        </LineMask>
      </h1>
      <p className="home-hero__terms">
        <span>
          {profile.city}, {profile.country} ({profile.timeZone})
        </span>{' '}
        <span>
          {profile.workplace}, {profile.contract}. {sentence(profile.notice)}
        </span>
      </p>
    </section>
  );
}
