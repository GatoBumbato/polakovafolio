import type { TextBlock as TextBlockData } from '@/content/types';
import { CaseSection } from './CaseSection';

export function TextBlock({ label, paragraphs }: TextBlockData) {
  return (
    <CaseSection label={label}>
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </CaseSection>
  );
}
