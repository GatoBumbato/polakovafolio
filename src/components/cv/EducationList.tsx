import { education } from '@/content/cv';
import './CvEntry.scss';

export function EducationList() {
  return education.map(({ when, subject, school, note }) => (
    <article key={subject} className="cv-entry">
      <p className="cv-entry__when">{when}</p>
      <div>
        <h3>{subject}</h3>
        {school && <p className="muted">{[school, note].filter(Boolean).join(' · ')}</p>}
      </div>
    </article>
  ));
}
