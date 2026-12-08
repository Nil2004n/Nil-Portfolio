import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="label" style={{ margin: 0 }}>404 · route not found</p>
        <h1>That page doesn&apos;t exist</h1>
        <p>The link may be old or mistyped. Try one of these instead.</p>
      </div>
      <ul style={{ marginBottom: "4rem" }}>
        <li><Link href="/work">Work</Link></li>
        <li><Link href="/blog">Blog</Link></li>
        <li><Link href="/">Home</Link></li>
      </ul>
    </div>
  );
}
