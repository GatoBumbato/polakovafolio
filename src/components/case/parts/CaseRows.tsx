import type { RowsPart, StepsPart } from '@/content/types';
import './CaseRows.scss';

/** Rows of a name and what there is to say about it. */
export function CaseRows({ items }: RowsPart) {
  return (
    <dl className="case-rows">
      {items.map(([name, text]) => (
        <div key={name} className={text ? undefined : 'case-rows__whole'}>
          <dt>{name}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The same rows with a number for a name. */
export function CaseSteps({ items }: StepsPart) {
  return (
    <ol className="case-rows case-rows--steps">
      {items.map((step) => (
        <li key={step}>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}
