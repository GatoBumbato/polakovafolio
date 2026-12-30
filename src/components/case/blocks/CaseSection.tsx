import type { ReactNode } from 'react';
import { ScrambleText } from '@/components/ui/ScrambleText';
import { cx } from '@/lib/cx';
import './CaseSection.scss';

interface CaseSectionProps {
  label: string;
  children: ReactNode;
  as?: 'section' | 'footer';
  /** It belongs to the section before it. */
  sub?: boolean;
  /** What it holds takes the whole right half; its paragraphs stay as wide as elsewhere. */
  full?: boolean;
  id?: string;
  className?: string;
}

/** A label in the left half of the page, its content in the right. */
export function CaseSection({
  label,
  children,
  as: Tag = 'section',
  sub,
  full,
  id,
  className,
}: CaseSectionProps) {
  return (
    <Tag id={id} className={cx('case-section', full && 'case-section--full', className)}>
      <ScrambleText as={sub ? 'h3' : 'h2'} className="case-section__label">
        {label}
      </ScrambleText>
      <div className="case-section__body">{children}</div>
    </Tag>
  );
}
