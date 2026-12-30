import type { CodePart } from '@/content/types';
import './CaseCode.scss';

/** In a script, or in markup. */
const COMMENT = /(\/\/.*|<!--.*?-->)/;

/** A few lines of code, their comments in grey. */
export function CaseCode({ label, text }: CodePart) {
  return (
    <pre className="case-code" tabIndex={0} role="region" aria-label={label}>
      <code>
        {text.split(COMMENT).map((piece, index) =>
          index % 2 ? (
            <span key={index} className="muted">
              {piece}
            </span>
          ) : (
            piece
          ),
        )}
      </code>
    </pre>
  );
}
