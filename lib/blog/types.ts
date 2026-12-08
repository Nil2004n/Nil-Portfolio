export type Post = {
  slug: string;
  title: string;
  summary: string;
  /** ISO date (YYYY-MM-DD) */
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  /** Markdown source. Rendered without raw HTML. */
  body: string;
  coverImage?: { src: string; alt: string };
  /** True only for clearly-labelled local test fixtures. */
  isTestFixture?: boolean;
};

/**
 * Replaceable content interface. A real provider (e.g. a CMS) must return
 * PUBLISHED posts only; drafts must never cross this boundary.
 */
export interface BlogSource {
  getPublishedPosts(): Promise<Post[]>;
}
