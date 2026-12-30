import { projects } from '@/content/projects';
import type { CaseBlock as Block, Project } from '@/content/types';
import { isPrerender } from '@/lib/env';
import { nextProjectId } from '@/lib/focus';
import { CaseBlock } from './blocks/CaseBlock';
import { CaseContact } from './CaseContact';
import { NextLink } from './next/NextLink';
import { NextProject } from './next/NextProject';
import './CaseBody.scss';

/** All that follows the top of a case: its blocks, how to write to me, and the next case to scroll on to. */
export function CaseBody({ blocks, project }: { blocks: Block[]; project: Project }) {
  const next = projects[nextProjectId(project.id)];
  const Next = isPrerender ? NextLink : NextProject;
  return (
    <>
      <div className="case-body">
        {blocks.map((block, index) => (
          // Blocks are static content: their order never changes.
          <CaseBlock key={index} block={block} opening={index === 0} project={project} />
        ))}
        <CaseContact />
      </div>
      <hr className="case-body__end" />
      {next && <Next project={next} />}
    </>
  );
}
