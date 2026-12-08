import type { Metadata } from "next";
import Link from "next/link";
import { mentoring, problemStatements } from "@/content/mentoring";
import { details, commonDeliverables } from "@/content/mentoring-detail";
import { ogImages } from "@/lib/site-url";

export const metadata: Metadata = {
  title: mentoring.title,
  description: mentoring.summary,
  alternates: { canonical: "/mentoring" },
  openGraph: { title: mentoring.title, description: mentoring.summary, images: ogImages("mentoring") },
  twitter: { card: "summary_large_image", images: ogImages("mentoring") },
};

export default function Mentoring() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="label" style={{ margin: 0 }}>mentoring</p>
        <h1>{mentoring.title}</h1>
        <p>{mentoring.summary}</p>
      </div>

      <dl className="facts" aria-label="Details">
        <div style={{ display: "contents" }}><dt>My role</dt><dd data-testid="mentoring-role">{mentoring.role}</dd></div>
        <div style={{ display: "contents" }}><dt>Event</dt><dd>IceBerg Cosmos hackathon</dd></div>
      </dl>


      <section className="ps-common" aria-labelledby="common-h">
        <h2 id="common-h" className="label">Every team delivers</h2>
        <ul>{commonDeliverables.map((d) => <li key={d}>{d}</li>)}</ul>
      </section>

      <nav aria-label="Problem statements" className="ps-toc">
        <h2 className="label">Problem statements</h2>
        <ol>
          {problemStatements.map((p) => (
            <li key={p.id}><a href={`#${p.slug}`}><span className="ps-id">{p.id}</span> {p.title}</a></li>
          ))}
        </ol>
      </nav>

      {problemStatements.map((p) => (
        <article key={p.id} id={p.slug} className="section ps" aria-labelledby={`${p.slug}-h`}>
          <div className="wrap" style={{ padding: 0 }}>
            <p className="label status" style={{ margin: 0 }}>{p.id}</p>
            <h2 id={`${p.slug}-h`} className="ps-title">{p.title}</h2>
            <dl className="facts">
              <div style={{ display: "contents" }}><dt>Theme</dt><dd>{p.theme}</dd></div>
              <div style={{ display: "contents" }}><dt>Target users</dt><dd>{p.users}</dd></div>
            </dl>
            <div className="prose">
              <h3>Background and problem statement</h3>
              <p>{p.background}</p>
              <h3>Expected solution</h3>
              <ul>{p.expected.map((e) => <li key={e}>{e}</li>)}</ul>
              <h3>MVP, demo, and evaluation</h3>
              <p>{p.mvp}</p>
            </div>
            {details[p.id] && (
              <div className="prose ps-guidance">
                <p className="label ps-guidance-label">Mentor guidance</p>
                <h3>Suggested approach</h3>
                <ul>{details[p.id].approach.map((a) => <li key={a}>{a}</li>)}</ul>
                <h3>Data for the demo</h3>
                <p>{details[p.id].data}</p>
                <h3>Suggested rubric</h3>
                <div className="table-wrap">
                  <table>
                    <thead><tr><th scope="col">Criterion</th><th scope="col">Weight</th><th scope="col">What good looks like</th></tr></thead>
                    <tbody>
                      {details[p.id].rubric.map((r) => (
                        <tr key={r.criterion}><th scope="row">{r.criterion}</th><td>{r.weight}</td><td>{r.looksLike}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <h3>Out of scope</h3>
                <ul>{details[p.id].outOfScope.map((o) => <li key={o}>{o}</li>)}</ul>
                <h3>Stretch goals</h3>
                <ul>{details[p.id].stretch.map((s) => <li key={s}>{s}</li>)}</ul>
                <h3>Risks to design for</h3>
                <ul>{details[p.id].risks.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
            )}
            <p><a href="#main">Back to top</a></p>
          </div>
        </article>
      ))}
      <p style={{ margin: "2rem 0 4rem" }}><Link href="/work">← All work</Link></p>
    </div>
  );
}
