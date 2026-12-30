import { useCallback, useState } from 'react';
import type { Project } from '@/content/types';

/** Case studies opened with the access code; kept only while the page is open. */
export function useUnlockedProjects() {
  const [unlocked, setUnlocked] = useState<Record<string, Project>>({});
  const unlock = useCallback(
    (project: Project) => setUnlocked((all) => ({ ...all, [project.id]: project })),
    [],
  );
  return { unlocked, unlock };
}
