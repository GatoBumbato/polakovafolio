import type { CSSProperties } from 'react';
import type { BarsPart } from '@/content/types';
import './CaseBars.scss';

/** Counts, each with a bar in proportion to the largest. */
export function CaseBars({ label, items }: BarsPart) {
  const most = Math.max(...items.map(([, count]) => count));
  return (
    <figure className="case-bars">
      <figcaption>{label}</figcaption>
      <dl>
        {items.map(([name, count]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd style={{ '--share': count / most } as CSSProperties}>
              {count > 0 && <span className="case-bars__bar" aria-hidden="true" />}
              {count}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
