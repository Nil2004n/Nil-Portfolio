import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {site.name} · {site.location}</span>
        <ul aria-label="Contact links">
          <li><a href="/now">Now</a></li>
          <li><a href="/mentoring">Mentoring</a></li>
          <li><a href={`mailto:${site.email}`}>Email</a></li>
          <li><a href={site.links.linkedin} rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={site.links.github} rel="noopener noreferrer">GitHub</a></li>
          <li><a href="/rss.xml">RSS</a></li>
        </ul>
      </div>
    </footer>
  );
}
