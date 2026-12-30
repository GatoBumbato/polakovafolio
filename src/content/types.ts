/**
 * A media path is relative to src/assets/projects (for example "lusq/cover.webp"), or a blob: URL once the locked
 * case study has been decrypted.
 */
export type MediaPath = string;

/** A still that is pixel-revealed first and then gives way to a looping clip. */
export interface Clip {
  video: MediaPath;
  poster: MediaPath;
  still: MediaPath;
  label: string;
}

export interface Picture {
  src: MediaPath;
  /** CSS aspect ratio, e.g. "16/10". */
  ratio: string;
  alt: string;
  caption?: string;
  /** The same picture as a file for the Markdown version, relative to it. */
  file?: string;
}

/**
 * Text may hold links, written as [words](href). An href is an address on the web, a path to a file in public/, or
 * "#id" for a page of this site.
 */
export interface TextBlock {
  type: 'text';
  label: string;
  paragraphs: string[];
}

export interface DetailsBlock {
  type: 'details';
  label: string;
  /** [name, value] or [name, words of the link, href] */
  items: ([string, string] | [string, string, string])[];
}

/** Rows of a name and what there is to say about it. */
export interface RowsPart {
  type: 'rows';
  items: ([string] | [string, string])[];
}

/** The same rows, numbered. */
export interface StepsPart {
  type: 'steps';
  items: string[];
}

export interface TablePart {
  type: 'table';
  /** What the table holds, for a reader who does not see the words around it. */
  label: string;
  head: string[];
  rows: string[][];
}

/** A count to a row, drawn as a bar. */
export interface BarsPart {
  type: 'bars';
  label: string;
  items: [string, number][];
}

export interface CodePart {
  type: 'code';
  label: string;
  text: string;
}

/** A picture beside the text, no wider than it was taken. */
export interface FigurePart extends Picture {
  type: 'figure';
  width: number;
}

export type Part = string | RowsPart | StepsPart | TablePart | BarsPart | CodePart | FigurePart;

/** A section with more in it than paragraphs. */
export interface SectionBlock {
  type: 'section';
  label: string;
  /** It belongs to the section before it. */
  sub?: boolean;
  parts: Part[];
}

/** A table as wide as the page. */
export interface TableBlock extends TablePart {
  note?: string;
}

export interface ImageBlock extends Picture {
  type: 'image';
}

export interface ImagePairBlock {
  type: 'pair';
  first: Picture;
  second: Picture;
}

export interface ReelBlock {
  type: 'reel';
  src: MediaPath;
  poster: MediaPath;
  ratio: string;
  /** Describes the clip to a reader who does not see it. */
  label: string;
  caption?: string;
  /** The same clip as a file for the Markdown version, relative to it. */
  file?: string;
}

/** A screenshot taken in the phone frame. */
export interface PhoneShot {
  src: MediaPath;
  alt: string;
}

export interface PhonesBlock {
  type: 'phones';
  /** Screenshots, or a clip playing in the frame. A bare path is a screenshot with nothing more to say about it. */
  items: (MediaPath | PhoneShot | Clip)[];
}

/** Parts that stay folded until somebody asks for them: a page a reader can take in, with everything behind it. */
export interface MoreBlock {
  type: 'more';
  label: string;
  items: { title: string; parts: Part[] }[];
}

export interface LockBlock {
  type: 'lock';
}

export type CaseBlock =
  | TextBlock
  | SectionBlock
  | TableBlock
  | DetailsBlock
  | ImageBlock
  | ImagePairBlock
  | ReelBlock
  | PhonesBlock
  | MoreBlock
  | LockBlock;

/** Two pictures of the same place, before and after a change, with a line between them to drag. */
export interface Comparison {
  before: MediaPath;
  after: MediaPath;
  /** Says what the line does. */
  label: string;
}

/** A prototype that can be clicked through on the case page. */
export interface Prototype {
  src: string;
  /** Named entry points, as [label, query or hash appended to src]. */
  views?: [string, string][];
  /** The colour of the prototype's own ground; the portfolio's bar above it takes it on a phone. */
  ground?: string;
}

/** With the role, the facts every case study opens with: the same five on every page. */
export interface Facts {
  team: string;
  timeline: string;
  tools: string;
  outcome: string;
  /**
   * One result in numbers, set apart on the tile and at the end of the outcome. Only what can be counted again on the work
   * itself or on the live site; the comment next to it says how. Numbers from the client's business go here once known.
   */
  metric: string;
}

export interface Project {
  id: string;
  title: string;
  /** One line that follows the title, in grey. */
  summary: string;
  /** What search results, link previews and llms.txt say about it; without one, the summary and the outcome. */
  description?: string;
  /** The name of its Markdown version, where that lies in the case's own folder; otherwise it is /work/<id>.md. */
  markdown?: string;
  role: string[];
  /** Left out until it is known; the build lists the projects without one. */
  year?: string;
  /** Known to the day (ISO 8601), and what the work is about: for the structured data. */
  date?: string;
  topics?: string[];
  category: string;
  location: string;
  facts: Facts;
  hero: Picture;
  /** The opening picture is halved, before and after; these two take its place, so that the line between them moves. */
  compare?: Comparison;
  site?: string;
  prototype?: Prototype;
  /** Path of the encrypted case study; the page shows the lock form until it is opened. */
  locked?: string;
  blocks: CaseBlock[];
}

/** How a project is presented on the home page and in the work list. The one under NDA has a panel instead. */
export interface Listing {
  cover: MediaPath;
  category: string;
  name: string;
  /** Status line; the number of the project follows it. */
  status: string;
  /** The full-width tile plays this clip; without one it shows the cover. */
  wideClip?: { video: MediaPath; still: MediaPath };
  /** The smaller tile: a phone playing a clip. Decorative, so it carries no label. Without one the tile is wide. */
  phoneClip?: Omit<Clip, 'label'>;
}
