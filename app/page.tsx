import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { featured, otherProjects, awardedProjects } from "@/content/projects";
import { experience } from "@/content/experience";
import { getPosts } from "@/lib/blog";
import ProjectRow from "@/components/ProjectRow";
import PostList from "@/components/PostList";
import TypedRoles from "@/components/TypedRoles";

export const revalidate = 300;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const posts = (await getPosts()).slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="label hero-eyebrow">{site.location}</p>
          <h1>{site.headline}</h1>
          <p>{site.intro}</p>
          <TypedRoles prefix="Building:" words={featured.map((p) => p.kicker)} />
          <ul className="hero-chips" aria-label="Focus areas">
            {site.focus.map((f) => <li key={f} className="tag">{f}</li>)}
          </ul>
          <div className="actions">
            <Link href="/work" className="btn primary">View my work</Link>
            <a href="#contact" className="btn secondary">Contact me</a>
          </div>
          <p className="hero-links">
            <a href={site.links.github} rel="noopener noreferrer">GitHub</a>
            <a href={site.links.linkedin} rel="noopener noreferrer">LinkedIn</a>
            <a href={`mailto:${site.email}`}>Email</a>
            <Link href="/terminal">Terminal</Link>
            <Link href="/now">Now</Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="featured">
        <div className="wrap">
          <h2 id="featured" className="label">Featured work</h2>
          <ul className="rows cards">{featured.map((p) => <ProjectRow key={p.slug} p={p} />)}</ul>
        </div>
      </section>

      <section className="section" aria-labelledby="writing">
        <div className="wrap">
          <h2 id="writing" className="label">Latest writing</h2>
          {posts.length ? (
            <>
              <PostList posts={posts} />
              <p><Link href="/blog">All posts</Link></p>
            </>
          ) : (
            <div className="empty">
              <p>The first posts are on the way. Topics: security engineering, edge and embedded systems, Linux and build systems, and project notes.</p>
              <p><Link href="/blog">Visit the blog</Link></p>
            </div>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="experience">
        <div className="wrap">
          <h2 id="experience" className="label">Experience</h2>
          <ul className="rows">
            {experience.map((r) => (
              <li key={r.org} className="row">
                <span className="label">{r.start} – {r.end}</span>
                <div>
                  <h3>{r.org}</h3>
                  <p className="muted">{r.title}</p>
                </div>
              </li>
            ))}
          </ul>
          <p><Link href="/about">Full experience, education and credentials</Link></p>
        </div>
      </section>

      <section className="section" aria-labelledby="selected">
        <div className="wrap">
          <h2 id="selected" className="label">Selected projects and awards</h2>
          <ul className="rows cards">
            {awardedProjects.map((p) => (
              <li key={p.title} className="row">
                <span className="label status">{p.award}</span>
                <div><h3>{p.title}</h3><p>{p.summary}</p></div>
              </li>
            ))}
            {otherProjects.map((p) => (
              <li key={p.title} className="row">
                <span className="label">Other project</span>
                <div><h3>{p.title}</h3><p>{p.summary}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="contact" aria-labelledby="contact-h">
        <div className="wrap">
          <h2 id="contact-h" className="label">Contact</h2>
          <div className="contact-card">
            <p className="measure">For work, collaboration, or a question about a project, email me.</p>
            <p><a className="contact-mail" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p>
              <a href={site.links.linkedin} rel="noopener noreferrer">LinkedIn</a>{" · "}
              <a href={site.links.github} rel="noopener noreferrer">GitHub</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
