import { Fragment } from 'react';
import './PrototypeViews.scss';

interface PrototypeViewsProps {
  views: [string, string][];
  current: number;
  onChange: (index: number) => void;
}

/** Switches between the prototype's entry points (e.g. the client's side and the admin): words, like the site's menu. */
export function PrototypeViews({ views, current, onChange }: PrototypeViewsProps) {
  return (
    <span className="prototype-views" role="group" aria-label="View">
      {views.map(([label], index) => (
        <Fragment key={label}>
          {index > 0 && ', '}
          <button type="button" aria-pressed={index === current} onClick={() => onChange(index)}>
            {label}
          </button>
        </Fragment>
      ))}
    </span>
  );
}
