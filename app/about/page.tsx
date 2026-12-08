import type { Metadata } from "next";
import { ogImages } from "@/lib/site-url";
import { site } from "@/content/site";
import { awardedProjects } from "@/content/projects";
import { experience, education, leadership, credentials, skills } from "@/content/experience";

export const metadata: Metadata = {
  title: "About",
  description: "Background, experience, education and credentials of Nilotpal Guha.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About", images: ogImages("about") },
  twitter: { card: "summary_large_image", images: ogImages("about") },
};

export default function About() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>About</h1>
        <p>{site.intro} Based in {site.location}.</p>
      </div>

      <section className="section" aria-labelledby="exp"><h2 id="exp" className="label">Experience</h2>
        <ul className="rows">
          {experience.map((r) => (
            <li key={r.org} className="row">
              <span className="label">{r.start} – {r.end}</span>
              <div><h3>{r.org}</h3><p className="muted">{r.title}</p><p>{r.summary}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="edu"><h2 id="edu" className="label">Education</h2>
        <h3>{education.school}</h3>
        <p className="muted">{education.degree}, {education.years}</p>
      </section>

      <section className="section" aria-labelledby="lead"><h2 id="lead" className="label">Leadership</h2>
        <ul className="rows">
          {leadership.map((l) => (
            <li key={l.org} className="row">
              <span className="label">Student leadership</span>
              <div><h3>{l.org}</h3><p className="muted">{l.title}</p>{l.summary && <p>{l.summary}</p>}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="cred"><h2 id="cred" className="label">Selected credentials</h2>
        <ul className="measure">{credentials.map((c) => <li key={c}>{c}</li>)}</ul>
      </section>

      <section className="section" aria-labelledby="awards"><h2 id="awards" className="label">Awards and results</h2>
        <ul className="rows">
          {awardedProjects.map((p) => (
            <li key={p.title} className="row"><span className="label status">{p.award}</span><div><h3>{p.title}</h3><p>{p.summary}</p></div></li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="skills"><h2 id="skills" className="label">Technical strengths</h2>
        <dl className="facts">
          {skills.map((s) => (<div key={s.group} style={{ display: "contents" }}><dt>{s.group}</dt><dd>{s.items.join(", ")}</dd></div>))}
        </dl>
      </section>
    </div>
  );
}
