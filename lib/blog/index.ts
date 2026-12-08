import type { BlogSource, Post } from "./types";
import { fixturePosts } from "./fixtures";

/**
 * Provider seam. Today: zero posts, or labelled test fixtures when
 * BLOG_TEST_FIXTURES=1. To integrate a CMS later, implement BlogSource and
 * return it from getSource(); nothing else in the app needs to change.
 */
const emptySource: BlogSource = { async getPublishedPosts() { return []; } };

const fixtureSource: BlogSource = {
  async getPublishedPosts() {
    // Draft exclusion lives at the source boundary, as a real provider's must.
    return fixturePosts.filter((p) => !p.draft).map((p) => {
      const rest: Post = { ...p };
      delete (rest as Partial<typeof p>).draft;
      return rest;
    });
  },
};

function getSource(): BlogSource {
  return process.env.BLOG_TEST_FIXTURES === "1" ? fixtureSource : emptySource;
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getSource().getPublishedPosts();
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug);
}

/** Tags that have at least one published post. */
export async function getTags(): Promise<{ tag: string; count: number }[]> {
  const counts = new Map<string, number>();
  for (const p of await getPosts()) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((a, b) => a.tag.localeCompare(b.tag));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
}
