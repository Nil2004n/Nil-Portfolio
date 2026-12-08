import type { Metadata } from "next";
import { ogImages } from "@/lib/site-url";
import Terminal from "@/components/Terminal";

const summary = "Ask a terminal about Nilotpal Guha: projects, experience, awards and certifications.";

export const metadata: Metadata = {
  title: "Terminal",
  description: summary,
  alternates: { canonical: "/terminal" },
  openGraph: { title: "Terminal", images: ogImages("terminal") },
  twitter: { card: "summary_large_image", images: ogImages("terminal") },
};

export default function TerminalPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="label" style={{ margin: 0 }}>interactive</p>
        <h1>Terminal</h1>
        <p>{summary} Answers are scripted from this site&apos;s own content. It is not an AI and runs entirely in your browser.</p>
      </div>
      <Terminal />
      <noscript><p className="muted">The terminal needs JavaScript. The same facts are on the <a href="/about">About</a> page.</p></noscript>
      <p style={{ margin: "2rem 0 4rem" }}><a href="/about">Prefer plain text? Read the About page.</a></p>
    </div>
  );
}
