import type { Project } from '../types';
import { ct24 } from './ct24';
import { megaProject } from './megaProject';
import { mwcare } from './mwcare';
import { prahaSportovni } from './prahaSportovni';
import { bodyforming } from './bodyforming';
import { lusq } from './lusq';
import { posteLente } from './posteLente';

export { listings } from './listings';

/** One file for each project; this is where they are put together. */
export const projects: Record<string, Project> = {
  'ct24-accessibility': ct24,
  'mega-project': megaProject,
  mwcare,
  'praha-sportovni': prahaSportovni,
  bodyforming,
  lusq,
  'poste-lente': posteLente,
};
