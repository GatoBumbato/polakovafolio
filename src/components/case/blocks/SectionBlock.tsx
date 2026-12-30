import { CasePart } from '@/components/case/parts/CasePart';
import type { SectionBlock as SectionBlockData } from '@/content/types';
import { CaseSection } from './CaseSection';

/** A section with more in it than paragraphs: rows, tables, bars, code, small pictures. */
export function SectionBlock({ label, sub, parts }: SectionBlockData) {
  return (
    <CaseSection label={label} sub={sub} full>
      {parts.map((part, index) => (
        // Parts are static content: their order never changes.
        <CasePart key={index} part={part} />
      ))}
    </CaseSection>
  );
}
