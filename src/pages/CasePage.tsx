import type { Arrival } from '@/app/navigation';
import { CaseBody } from '@/components/case/CaseBody';
import { CaseHero } from '@/components/case/hero/CaseHero';
import { View } from '@/components/layout/View';
import type { Project } from '@/content/types';

interface CasePageProps {
  project: Project;
  visit: number;
  arrival: Arrival | null;
}

/** A case study. It ends with the next one's hero, so the reader can scroll on from case to case. */
export function CasePage({ project, visit, arrival }: CasePageProps) {
  return (
    <View id={project.id} active visit={visit} instant={arrival !== null} className="case gutter">
      <header className="case-hero">
        <CaseHero project={project} arrival={arrival} />
      </header>
      <CaseBody blocks={project.blocks} project={project} />
    </View>
  );
}
