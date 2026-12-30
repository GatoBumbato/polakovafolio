import type { CaseBlock as Block, Project } from '@/content/types';
import { DetailsBlock } from './DetailsBlock';
import { ImageBlock } from './ImageBlock';
import { ImagePairBlock } from './ImagePairBlock';
import { IntroBlock } from './IntroBlock';
import { LockedBlock } from './LockedBlock';
import { MoreBlock } from './MoreBlock';
import { PhonesBlock } from './PhonesBlock';
import { ReelBlock } from './ReelBlock';
import { SectionBlock } from './SectionBlock';
import { TableBlock } from './TableBlock';
import { TextBlock } from './TextBlock';

interface CaseBlockProps {
  block: Block;
  /** The first block: its text is set large, as a statement, with no visible label. */
  opening: boolean;
  project: Project;
}

/** One block of a case study, by its type. */
export function CaseBlock({ block, opening, project }: CaseBlockProps) {
  switch (block.type) {
    case 'text':
      return opening ? <IntroBlock {...block} /> : <TextBlock {...block} />;
    case 'section':
      return <SectionBlock {...block} />;
    case 'table':
      return <TableBlock {...block} />;
    case 'details':
      return <DetailsBlock {...block} />;
    case 'image':
      return <ImageBlock {...block} />;
    case 'pair':
      return <ImagePairBlock {...block} />;
    case 'reel':
      return <ReelBlock {...block} />;
    case 'phones':
      return <PhonesBlock {...block} />;
    case 'more':
      return <MoreBlock {...block} />;
    case 'lock':
      return <LockedBlock project={project} />;
  }
}
