import type { ReactNode } from 'react';
import { ScrambleText } from '@/components/ui/ScrambleText';
import type { Project } from '@/content/types';
import { CaseFacts } from './CaseFacts';
import './CaseHead.scss';

interface CaseHeadProps {
  /** The line over the title. */
  label: string;
  title: string;
  summary: string;
  about: Pick<Project, 'role' | 'facts'>;
  as?: 'h1' | 'p';
  /** Carried over from the teaser: the labels do not shuffle again. */
  settled?: boolean;
  /** Stands on the label's line, on the left. */
  children?: ReactNode;
}

/** The top of a case: its name and a grey line at display size, then the facts. */
export function CaseHead({
  label,
  title,
  summary,
  about,
  as: Title = 'h1',
  settled = false,
  children,
}: CaseHeadProps) {
  return (
    <>
      <div className="case-head__meta">
        {children}
        <ScrambleText className="case-head__label" settled={settled}>
          {label}
        </ScrambleText>
      </div>
      <Title className="case-head__title">
        <span>{title}</span> <span className="muted">{summary}</span>
      </Title>
      <CaseFacts about={about} settled={settled} />
    </>
  );
}
