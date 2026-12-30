import { useRef } from 'react';
import { useBooted } from '@/app/boot';
import { linkTo } from '@/app/routes';
import type { Listing, Project } from '@/content/types';
import { useOnceInView } from '@/hooks/useOnceInView';
import { cx } from '@/lib/cx';
import { isPrerender } from '@/lib/env';
import { mediaUrl } from '@/lib/media';
import './WorkCard.scss';

const IN_VIEW = { rootMargin: '0px 0px -8% 0px' };

interface WorkCardProps {
  listing: Listing;
  project: Project;
}

export function WorkCard({ listing, project }: WorkCardProps) {
  const imageRef = useRef<HTMLDivElement>(null);
  const booted = useBooted();
  const seen = useOnceInView(imageRef, IN_VIEW);
  const visible = isPrerender || (booted && seen);

  return (
    <li className="work-card">
      <a href={linkTo(project.id)}>
        <div ref={imageRef} className={cx('work-card__image', visible && 'is-visible')}>
          <img
            src={mediaUrl(listing.cover)}
            alt=""
            decoding="async"
            loading={isPrerender ? 'lazy' : undefined}
          />
        </div>
        <h2 className="work-card__name">
          {listing.name}
          <span className="sr-only"> case study</span>
        </h2>
        <p className="work-card__category">{listing.category}</p>
        <p className="work-card__status">
          {listing.status} · <b>{project.facts.metric}</b>
        </p>
      </a>
    </li>
  );
}
