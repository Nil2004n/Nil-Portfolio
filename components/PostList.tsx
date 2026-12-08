import Link from "next/link";
import type { Post } from "@/lib/blog/types";
import { formatDate } from "@/lib/blog";
import { readingMinutes } from "@/lib/blog/reading-time";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="rows">
      {posts.map((p) => (
        <li key={p.slug} className="row">
          <span className="label"><time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time> · {readingMinutes(p.body)} min</span>
          <div>
            <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
            <p>{p.summary}</p>
            <p>{p.tags.map((t) => <Link key={t} href={`/blog/tag/${t}`} className="tag">{t}</Link>)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
