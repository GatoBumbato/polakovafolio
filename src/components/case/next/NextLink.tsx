import { linkTo } from '@/app/routes';
import type { Project } from '@/content/types';
import './NextLink.scss';

/** The next case as a plain link, where no script can open it in place. It repeats nothing of that case but its name. */
export function NextLink({ project }: { project: Project }) {
  return (
    <nav className="next-link" aria-label="Next project">
      <a className="text-heading" href={linkTo(project.id)}>
        <span className="muted">Next project:</span> {project.title} case study
      </a>
    </nav>
  );
}
