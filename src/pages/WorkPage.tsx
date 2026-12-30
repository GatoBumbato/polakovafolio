import { PageHead } from '@/components/layout/PageHead';
import { View } from '@/components/layout/View';
import { NdaPanel } from '@/components/work/NdaPanel';
import { WorkCard } from '@/components/work/WorkCard';
import { listings, projects } from '@/content/projects';
import { orderedProjects } from '@/lib/focus';
import './WorkPage.scss';

export function WorkPage({ active, visit }: { active: boolean; visit: number }) {
  return (
    <View id="work" active={active} visit={visit}>
      <PageHead
        title="Work"
        line="Brand, design systems and front end — designed and built by the same person."
      />
      <ol className="work-list gutter">
        {orderedProjects.map((id) => {
          const listing = listings[id];
          const project = projects[id];
          if (listing && project) return <WorkCard key={id} listing={listing} project={project} />;
          return (
            <li key={id} className="work-list__panel">
              <NdaPanel />
            </li>
          );
        })}
      </ol>
    </View>
  );
}
