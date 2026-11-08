export type ReadingMode = 'lattsam' | 'rigoros';

export type Category = {
  id: string; // e.g. 'G', 'S', 'A', 'N', 'R', 'V', 'T', 'D', 'P', 'Y', 'E'
  title: string;
  lessons: number;
};

export type RegistryLesson = {
  id: string; // stable ID, e.g. 'G01', 'T01', 'E01'
  section: 'docs' | 'mer';
  slug: string; // e.g. '/verb/tempus/presens'
  href: string; // e.g. '/docs/verb/tempus/presens'
  title: string;
  suggestedLevel?: string; // 'A1', 'A2', 'B1', 'B2'
  prerequisites: string[]; // array of lesson IDs
  requiredCoverage?: string;
  status: 'planned' | 'draft' | 'review' | 'ready';
  sources?: string[];
  languageReview?: 'not-started' | 'passed' | 'pending';
  learningPathStep?: number | null;
  minimumExamples?: number;
  minimumQuizItems?: number;
};

export type DocFrontmatter = {
  id?: string;
  title: string;
  description: string;
  slug: string;
  sidebar_position: number;
  category?: string;
  suggestedLevels?: string[];
  prerequisites?: string[];
  objectives?: string[];
  relatedLessons?: string[];
  rigoros?: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

export type DocMeta = DocFrontmatter & {
  /** Stabilt genomgångs-ID, t.ex. 'T01' eller 'E02'. */
  id: string;
  /** Sökväg på disk, relativt projektroten. */
  file: string;
  /** URL-segment efter /docs, t.ex. ['verb', 'tempus', 'presens']. */
  segments: string[];
  /** Full URL, t.ex. /docs/verb/tempus/presens. */
  href: string;
  /** Kategorierna ovanför sidan, ytterst först. */
  categoryPath: string[];
  titleLattsam?: string;
  descriptionLattsam?: string;
};

export type Doc = DocMeta & {
  content: string;
  headings: Heading[];
  contentLattsam?: string;
  headingsLattsam?: Heading[];
};

export type Heading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type SidebarCategory = {
  id?: string;
  label: string;
  position: number;
  items: SidebarNode[];
  rigoros?: boolean;
};

export type SidebarLink = {
  id?: string;
  label: string;
  labelLattsam?: string;
  href: string;
  position: number;
  rigoros?: boolean;
  suggestedLevel?: string;
};

export type SidebarNode =
  | ({kind: 'category'} & SidebarCategory)
  | ({kind: 'link'} & SidebarLink);

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  href: string;
  file: string;
  mainLessonId?: string;
};

export type BlogPost = BlogPostMeta & {
  content: string;
  headings: Heading[];
};
