import { CasePart } from '@/components/case/parts/CasePart';
import { Arrow } from '@/components/ui/Arrow';
import type { MoreBlock as MoreBlockData } from '@/content/types';
import { CaseSection } from './CaseSection';
import './MoreBlock.scss';

/** What stands behind the case, folded: the whole text is on the page, each part opens when it is asked for. */
export function MoreBlock({ label, items }: MoreBlockData) {
  return (
    <CaseSection label={label} full>
      <div className="case-more">
        {items.map(({ title, parts }) => (
          <details key={title} className="case-more__item">
            <summary className="case-more__title">
              {title} <Arrow className="case-more__arrow" />
            </summary>
            <div className="case-more__body">
              {parts.map((part, index) => (
                // Parts are static content: their order never changes.
                <CasePart key={index} part={part} />
              ))}
            </div>
          </details>
        ))}
      </div>
    </CaseSection>
  );
}
