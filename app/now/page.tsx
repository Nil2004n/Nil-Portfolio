import type { Metadata } from "next";
import Link from "next/link";
import { nowRoles, nowProjects, nowUpdated } from "@/content/now";
import { ogImages } from "@/lib/site-url";

const summary = "What Nilotpal Guha is working on right now.";

export const metadata: Metadata = {
  title: "Now",
  description: summary,
  alternates: { canonical: "/now" },
  openGraph: { title: "Now", description: summary, images: ogImages("now") },
  twitter: { card: "summary_large_image", images: ogImages("now") },
};

export default function Now() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="label" style={{ margin: 0 }}>updated {nowUpdated}</p>
        <h1>Now</h1>
        <p>{summary} Everything here comes from the About and Work pages, so it stays in step with them.</p>
      </div>

      <section className="section" aria-labelledby="roles"><h2 id="roles" className="label">Currently</h2>
        <ul className="rows">
          {nowRoles.map((r) => (
            <li key={r.org} className="row">
              <span className="label status">since {r.start}</span>
              <div><h3>{r.org}</h3><p className="muted">{r.title}</p><p>{r.summary}</p></div>
            </li>
          ))}
        </ul>
      </section>

      {nowProjects.length > 0 && (
        <section className="section" aria-labelledby="building"><h2 id="building" className="label">In development</h2>
          <ul className="rows">
            {nowProjects.map((p) => (
              <li key={p.slug} className="row">
                <span className="label status">{p.status}</span>
                <div><h3><Link href={`/work/${p.slug}`}>{p.title}</Link></h3><p className="muted">{p.kicker}</p><p>{p.summary}</p></div>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p style={{ margin: "2rem 0 4rem" }}><Link href="/about">Full background</Link></p>
    </div>
  );
}
