import { profile } from '@/content/site';
import type { Project } from '@/content/types';
import { isPrerender } from '@/lib/env';
import { CaseSection } from './CaseSection';
import { LockForm } from './LockForm';

/** Stands in for the case under NDA until the access code opens it. */
export function LockedBlock({ project }: { project: Project }) {
  return (
    <CaseSection label="Locked">
      <p>
        This case study is under NDA, so it is locked. I walk through it in interviews; for an access code,
        write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
      {/* Only a script can open it. */}
      {!isPrerender && <LockForm project={project} />}
    </CaseSection>
  );
}
