import { InlineLinks } from '@/components/ui/InlineLinks';
import type { Job } from '@/content/cv';
import './CvEntry.scss';

export function JobEntry({ job }: { job: Job }) {
  const company = job.url ? (
    <a href={job.url} target="_blank" rel="noopener">
      {job.company}
    </a>
  ) : (
    job.company
  );
  return (
    <article className="cv-entry">
      <p className="cv-entry__when">
        {job.when}
        {job.length && <span className="muted"> {job.length}</span>}
      </p>
      <div>
        <h3>{job.position}</h3>
        <p className="muted">
          {company}
          {company && ' · '}
          {job.about}
        </p>
        <ul className="cv-entry__points">
          {job.points.map((point) => (
            <li key={point}>
              <InlineLinks>{point}</InlineLinks>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
