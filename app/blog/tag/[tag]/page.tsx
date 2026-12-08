import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts, getTags } from "@/lib/blog";
import PostList from "@/components/PostList";

type Props = { params: Promise<{ tag: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getTags()).map((t) => ({ tag: t.tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  return { title: `Posts tagged ${decodeURIComponent(tag)}`, alternates: { canonical: `/blog/tag/${tag}` } };
}

export default async function TagPage({ params }: Props) {
  const tag = decodeURIComponent((await params).tag);
  const posts = (await getPosts()).filter((p) => p.tags.includes(tag));
  if (!posts.length) notFound(); // no empty tag pages
  return (
    <div className="wrap">
      <div className="page-head"><h1>Tagged: {tag}</h1></div>
      <PostList posts={posts} />
      <p style={{ margin: "3rem 0 4rem" }}><Link href="/blog">← All posts</Link></p>
    </div>
  );
}
