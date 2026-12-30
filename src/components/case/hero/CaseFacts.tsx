import { ScrambleText } from '@/components/ui/ScrambleText';
import type { Project } from '@/content/types';
import { keyFacts } from '@/lib/keyFacts';
import './CaseFacts.scss';

/** A name with a hyphen in it, such as axe-core, stays on one line. */
const withWholeNames = (fact: string) =>
  fact.split(/(\S+-\S+)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="case-facts__name">
        {part}
      </span>
    ) : (
      part
    ),
  );

/** What the project was in five facts, named the same on every case study. No line starts with a dot. */
export function CaseFacts({ about, settled }: { about: Pick<Project, 'role' | 'facts'>; settled: boolean }) {
  return (
    <dl className="case-facts">
      {keyFacts(about).map(([name, fact]) => (
        <div key={name}>
          <ScrambleText as="dt" settled={settled}>
            {name}
          </ScrambleText>
          <dd>{withWholeNames(fact.replaceAll(' · ', '\u00a0· '))}</dd>
        </div>
      ))}
    </dl>
  );
}
