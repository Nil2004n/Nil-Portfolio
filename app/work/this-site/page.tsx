import type { Metadata } from "next";
import Link from "next/link";
import { formatBuiltAt, readBuildInfo } from "@/lib/build-info";
import { ogImages } from "@/lib/site-url";

const title = "This site";
const summary = "How this portfolio is built: what runs on the server, what runs in the browser, and the trade-offs behind both.";

export const metadata: Metadata = {
  title,
  description: summary,
  alternates: { canonical: "/work/this-site" },
  openGraph: { title, description: summary, type: "article", images: ogImages("this-site") },
};

export default function ThisSite() {
  // Read at build time (static page). Only allowlisted, format-checked fields come back.
  const info = readBuildInfo();
  const fields: [string, string][] = [];
  if (info.version) fields.push(["Version", info.version]);
  if (info.commit) fields.push(["Commit", info.commit]);
  if (info.builtAt) fields.push(["Built", formatBuiltAt(info.builtAt)]);

  return (
    <article className="wrap">
      <div className="page-head">
        <p className="label status" style={{ margin: 0 }}>this site</p>
        <h1>How this site is built</h1>
        <p>{summary} It is a case study of the portfolio itself, separate from the three featured projects.</p>
      </div>
      <div className="prose">
        <h2>What runs where</h2>
        <p>
          <strong>On the server, at build or revalidation time:</strong> the home, work, about and case study pages
          are rendered to HTML ahead of time with Next.js (App Router). Blog pages are rendered the same way and
          refreshed on a five-minute interval. The sitemap, RSS feed and social image are also generated server-side,
          and they are left out entirely when no public origin is configured, rather than emitting localhost URLs.
        </p>
        <p>
          <strong>In the browser:</strong> only what needs interaction: the theme toggle, the header&apos;s
          active-link highlighting, the Ctrl/⌘+K jump menu and the copy button on code blocks. The hero rings,
          particles and scroll effects are plain CSS and are switched off under reduced motion.
        </p>

        <h2>How content and blog stay separate</h2>
        <ul>
          <li><code>content/</code> holds portfolio facts as typed data. Routine edits do not touch components.</li>
          <li><code>lib/blog/</code> reads posts through a small <code>BlogSource</code> interface, so the storage behind it can change without touching pages. Drafts and test fixtures are filtered there.</li>
        </ul>

        <h2>What would change if usage or editorial needs grew</h2>
        <ul>
          <li>More posts or more authors: move the blog behind a real content source using the existing <code>BlogSource</code> seam, with an approval step before anything publishes.</li>
          <li>More contributors: run lint, type checks and tests in CI instead of only locally.</li>
        </ul>

        <h2>Run it and its checks locally</h2>
        <pre><code>{`npm install
npm run dev            # http://localhost:3000

npm run lint
npm run typecheck
npm test               # unit tests (build info)
npm run build
npm run test:e2e       # production builds + Playwright smoke tests`}</code></pre>
        <p>
          The end-to-end run is a local smoke test against a production build on this machine. It is not an uptime
          check and says nothing about any deployed environment. Source link: no public repository is published yet,
          so none is shown here.
        </p>

        <h2>Build info</h2>
      </div>
      <details className="buildinfo">
        <summary>Show build details</summary>
        {fields.length ? (
          <dl>{fields.map(([k, v]) => <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        ) : (
          <p>No build information is available for this build.</p>
        )}
        <p>Generated at build time from three allowlisted fields. Nothing else is read or shown.</p>
      </details>
      <p style={{ margin: "3rem 0 4rem" }}><Link href="/work">← All work</Link></p>
    </article>
  );
}
