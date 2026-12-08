import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featured, getProject } from "@/content/projects";
import { ogImages } from "@/lib/site-url";
import { PinacaFigure, TrinityFigure } from "@/components/Figures";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, type: "article", images: ogImages(`project-${p.slug}`) },
  };
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <article className="wrap">
      <div className="page-head">
        <p className="label status" style={{ margin: 0 }}>{p.status}</p>
        <h1>{p.title}</h1>
        <p>{p.kicker}. {p.statusNote}</p>
      </div>
      <div className="measure" style={{ maxWidth: "none" }}>
        {p.figure === "pinaca" && <PinacaFigure />}
        {p.figure === "trinity" && <TrinityFigure />}
        <div className="prose">
          {p.draftNote && <p className="notice" data-testid="draft-notice">{p.draftNote}</p>}
          <h2>Problem</h2>
          <p>{p.problem}</p>
          <h2>My role</h2>
          <p>{p.role}</p>
          <h2>Approach and decisions</h2>
          <ul>{p.decisions.map((d) => <li key={d}>{d}</li>)}</ul>
          <h2>Current status</h2>
          <p>{p.result}</p>
          <h2>Stack</h2>
          <p>{p.stack.map((s) => <span key={s} className="tag">{s}</span>)}</p>
          {p.links.length > 0 && (
            <>
              <h2>Links</h2>
              <ul>{p.links.map((l) => <li key={l.href}><a href={l.href} rel="noopener noreferrer">{l.label}</a></li>)}</ul>
            </>
          )}
        </div>
      </div>
      <p style={{ margin: "3rem 0 4rem" }}><Link href="/work">← All work</Link></p>
    </article>
  );
}
