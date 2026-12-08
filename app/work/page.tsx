import type { Metadata } from "next";
import { ogImages } from "@/lib/site-url";
import Link from "next/link";
import { featured, otherProjects, awardedProjects } from "@/content/projects";
import ProjectRow from "@/components/ProjectRow";

export const metadata: Metadata = {
  title: "Work",
  description: "Security, Linux and edge projects by Nilotpal Guha.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Work", images: ogImages("work") },
  twitter: { card: "summary_large_image", images: ogImages("work") },
};

export default function Work() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Work</h1>
        <p>Four featured projects, each described with what it is, my role, and its current status.</p>
      </div>
      <h2 className="label">Featured</h2>
      <ul className="rows">{featured.map((p) => <ProjectRow key={p.slug} p={p} />)}</ul>
      <h2 className="label" style={{ marginTop: "3rem" }}>This site</h2>
      <ul className="rows">
        <li className="row">
          <span className="label status">case study</span>
          <div>
            <h3><Link href="/work/this-site">How this site is built</Link></h3>
            <p>What runs on the server and in the browser, and the trade-offs behind it.</p>
          </div>
        </li>
      </ul>
      <h2 className="label" style={{ marginTop: "3rem" }}>Mentoring</h2>
      <ul className="rows">
        <li className="row">
          <span className="label status">mentoring</span>
          <div>
            <h3><Link href="/mentoring">IceBerg Cosmos Hackathon Mentoring</Link></h3>
            <p>Ten proposed hackathon problem statements, each with the expected solution and how it would be judged.</p>
          </div>
        </li>
      </ul>
      <h2 className="label" style={{ marginTop: "3rem" }}>Other projects</h2>
      <ul className="rows">
        {otherProjects.map((p) => (
          <li key={p.title} className="row"><span className="label">Project</span><div><h3>{p.title}</h3><p>{p.summary}</p></div></li>
        ))}
      </ul>
      <h2 className="label" style={{ marginTop: "3rem" }}>Selected projects and awards</h2>
      <ul className="rows" style={{ marginBottom: "4rem" }}>
        {awardedProjects.map((p) => (
          <li key={p.title} className="row"><span className="label status">{p.award}</span><div><h3>{p.title}</h3><p>{p.summary}</p></div></li>
        ))}
      </ul>
    </div>
  );
}
