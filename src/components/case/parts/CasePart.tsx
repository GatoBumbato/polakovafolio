import { InlineLinks } from '@/components/ui/InlineLinks';
import type { Part } from '@/content/types';
import { CaseBars } from './CaseBars';
import { CaseCode } from './CaseCode';
import { CaseFigure } from './CaseFigure';
import { CaseRows, CaseSteps } from './CaseRows';
import { CaseTable } from './CaseTable';

/** One part of a section, by its type; plain text is a paragraph. */
export function CasePart({ part }: { part: Part }) {
  if (typeof part === 'string') {
    return (
      <p>
        <InlineLinks>{part}</InlineLinks>
      </p>
    );
  }
  switch (part.type) {
    case 'rows':
      return <CaseRows {...part} />;
    case 'steps':
      return <CaseSteps {...part} />;
    case 'table':
      return <CaseTable {...part} />;
    case 'bars':
      return <CaseBars {...part} />;
    case 'code':
      return <CaseCode {...part} />;
    case 'figure':
      return <CaseFigure {...part} />;
  }
}
