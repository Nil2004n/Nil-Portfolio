import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts, formatDate } from "@/lib/blog";
import { ogImages } from "@/lib/site-url";
import { readingMinutes } from "@/lib/blog/reading-time";
import Markdown from "@/components/Markdown";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article", title: post.title, description: post.summary,
      publishedTime: post.publishedAt, tags: post.tags,
      images: post.coverImage ? [post.coverImage.src] : ogImages(`post-${post.slug}`),
    },
    ...(post.isTestFixture ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function Post({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <article className="wrap">
      <header className="page-head">
        {post.isTestFixture && <p className="notice" role="note">TEST FIXTURE: not a real post.</p>}
        <p className="label" style={{ margin: 0 }}>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span className="post-meta"> · {readingMinutes(post.body)} min read</span>
        </p>
        <h1>{post.title}</h1>
        <p>{post.summary}</p>
        <p>{post.tags.map((t) => <Link key={t} href={`/blog/tag/${t}`} className="tag">{t}</Link>)}</p>
      </header>
      {post.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverImage.src} alt={post.coverImage.alt} style={{ maxWidth: "100%" }} />
      )}
      <Markdown source={post.body} />
      <p style={{ margin: "3rem 0 4rem" }}><Link href="/blog">← All posts</Link></p>
    </article>
  );
}
