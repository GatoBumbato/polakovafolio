import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { cx } from '@/lib/cx';
import './AboutSection.scss';

interface AboutSectionProps {
  id: string;
  title: string;
  /** Less room under it, for the shorter sections. */
  compact?: boolean;
  /** What stands under the title, on the left. */
  aside?: ReactNode;
  children: ReactNode;
}

export function AboutSection({ id, title, compact = false, aside, children }: AboutSectionProps) {
  return (
    <section
      className={cx('about-section', compact && 'about-section--compact', 'gutter')}
      aria-labelledby={id}
    >
      <div className="about-section__aside">
        <Reveal as="h2" id={id} className="about-lead">
          {title}
        </Reveal>
        {aside}
      </div>
      <div className="about-section__main">{children}</div>
    </section>
  );
}
