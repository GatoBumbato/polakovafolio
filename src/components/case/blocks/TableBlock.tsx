import { CaseTable } from '@/components/case/parts/CaseTable';
import { InlineLinks } from '@/components/ui/InlineLinks';
import type { TableBlock as TableBlockData } from '@/content/types';
import './TableBlock.scss';

/** A table as wide as the page, with a note under its right half. */
export function TableBlock({ note, ...table }: TableBlockData) {
  return (
    <div className="case-wide-table">
      <CaseTable {...table} wide />
      {note && (
        <p className="case-wide-table__note">
          <InlineLinks>{note}</InlineLinks>
        </p>
      )}
    </div>
  );
}
