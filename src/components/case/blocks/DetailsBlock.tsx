import { linkProps } from '@/app/links';
import { Arrow } from '@/components/ui/Arrow';
import { ScrambleText } from '@/components/ui/ScrambleText';
import type { DetailsBlock as DetailsBlockData } from '@/content/types';
import './DetailsBlock.scss';

/** Facts about the project as rows: a name and its value or link. */
export function DetailsBlock({ label, items }: DetailsBlockData) {
  return (
    <section className="case-details">
      <ScrambleText as="h2" className="case-details__label">
        {label}
      </ScrambleText>
      <ul className="case-details__list">
        {items.map(([name, value, href]) => (
          <li key={name}>
            <span>{name}</span>{' '}
            <small>
              {href ? (
                <a {...linkProps(href)}>
                  {value} <Arrow />
                </a>
              ) : (
                value
              )}
            </small>
          </li>
        ))}
      </ul>
    </section>
  );
}
