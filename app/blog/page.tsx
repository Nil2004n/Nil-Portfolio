import Link from "next/link";
import type { Metadata } from "next";
import { ogImages } from "@/lib/site-url";
import { getPosts, getTags } from "@/lib/blog";
import { blogCategories } from "@/content/site";
import PostList from "@/components/PostList";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical writing on security engineering, edge systems and Linux builds.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { title: "Blog", images: ogImages("blog") },
  twitter: { card: "summary_large_image", images: ogImages("blog") },
  ...(process.env.BLOG_TEST_FIXTURES === "1" ? { robots: { index: false, follow: false } } : {}),
};

export default async function Blog() {
  const [posts, tags] = await Promise.all([getPosts(), getTags()]);
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Blog</h1>
        <p>Writing on security engineering, edge and embedded systems, Linux and build systems, and project notes.</p>
      </div>
      {posts.some((p) => p.isTestFixture) && (
        <p className="notice" role="note">TEST FIXTURES: local verification content, not real posts.</p>
      )}
      {tags.length > 0 && (
        <nav aria-label="Filter by tag" style={{ marginBottom: "1.5rem" }}>
          {tags.map((t) => <Link key={t.tag} href={`/blog/tag/${t.tag}`} className="tag">{t.tag} ({t.count})</Link>)}
        </nav>
      )}
      {posts.length ? (
        <PostList posts={posts} />
      ) : (
        <div className="empty" style={{ marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "1.5rem" }}>No posts yet</h2>
          <p>The first articles are being written. They will cover:</p>
          <ul>{blogCategories.map((c) => <li key={c}>{c}</li>)}</ul>
          <p>In the meantime, see my <Link href="/work">work</Link> or <a href="/rss.xml">subscribe by RSS</a>.</p>
        </div>
      )}
    </div>
  );
}
