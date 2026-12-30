import { createContext, useContext } from 'react';
import type { Project } from '@/content/types';

/** Stores a case study that has been opened with its access code, for the rest of the visit. */
export const UnlockContext = createContext<(project: Project) => void>(() => {});

export const useUnlock = () => useContext(UnlockContext);
