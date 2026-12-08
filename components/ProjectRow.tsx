import Link from "next/link";
import type { Project } from "@/content/projects";

export default function ProjectRow({ p }: { p: Project }) {
  return (
    <li className="row">
      <span className="label status">{p.status}</span>
      <div>
        <h3><Link href={`/work/${p.slug}`}>{p.title}</Link></h3>
        <p className="muted">{p.kicker}</p>
        <p>{p.summary}</p>
      </div>
    </li>
  );
}
