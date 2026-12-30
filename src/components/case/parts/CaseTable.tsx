import { InlineLinks } from '@/components/ui/InlineLinks';
import type { TablePart } from '@/content/types';
import { cx } from '@/lib/cx';
import './CaseTable.scss';

interface CaseTableProps extends TablePart {
  /** Across the page, with its columns on the page's own. */
  wide?: boolean;
}

/** A table. Its rows turn into blocks on a phone when it is wide, so its roles are written out. */
export function CaseTable({ label, head, rows, wide = false }: CaseTableProps) {
  return (
    <table className={cx('case-table', wide && 'case-table--wide')} role="table" aria-label={label}>
      <thead role="rowgroup">
        <tr role="row">
          {head.map((name) => (
            <th key={name} role="columnheader" scope="col">
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((cells) => (
          <tr key={cells[0]} role="row">
            {cells.map((cell, index) => (
              <td key={head[index]} role="cell">
                <InlineLinks>{cell}</InlineLinks>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
