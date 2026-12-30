import { cvSkills, spokenLanguages } from '@/content/cv';
import './CvEntry.scss';

export function SkillsList() {
  return (
    <dl>
      {cvSkills.map(([area, items]) => (
        <div key={area} className="cv-entry">
          <dt>{area}</dt>
          <dd className="muted">{items.join(', ')}</dd>
        </div>
      ))}
      <div className="cv-entry">
        <dt>Languages</dt>
        <dd className="muted">
          {spokenLanguages.map(([language, level]) => `${language} (${level})`).join(', ')}
        </dd>
      </div>
    </dl>
  );
}
