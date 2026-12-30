import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import './CvSection.scss';

/** One part of the CV: its name on the left, what belongs to it on the right. */
export function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cv-section gutter" aria-label={title}>
      <Reveal as="h2" className="cv-section__title">
        {title}
      </Reveal>
      <Reveal className="cv-section__body">{children}</Reveal>
    </section>
  );
}
