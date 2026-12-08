"use client";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/content/site";

type Item = { label: string; hint: string; href: string };

const items: Item[] = [
  { label: "Home", hint: "/", href: "/" },
  ...site.nav.map((n) => ({ label: n.label, hint: n.href, href: n.href })),
  { label: "Now", hint: "/now", href: "/now" },
  { label: "IceBerg Cosmos mentoring", hint: "/mentoring", href: "/mentoring" },
  { label: "How this site is built", hint: "/work/this-site", href: "/work/this-site" },
  { label: "Email", hint: "mailto", href: `mailto:${site.email}` },
  { label: "GitHub", hint: "external", href: site.links.github },
  { label: "LinkedIn", hint: "external", href: site.links.linkedin },
  { label: "RSS feed", hint: "/rss.xml", href: "/rss.xml" },
];

export const OPEN_PALETTE_EVENT = "open-palette";

/** Ctrl/⌘+K jump menu. A native <dialog> (focus trap, Esc, focus return) with a combobox/listbox. Not a shell: it only navigates. */
export default function CommandPalette({ posts = [] }: { posts?: { title: string; slug: string }[] }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const id = useId();

  const all = [...items, ...posts.map((p) => ({ label: p.title, hint: "post", href: `/blog/${p.slug}` }))];
  const shown = all.filter((i) => `${i.label} ${i.hint}`.toLowerCase().includes(q.trim().toLowerCase()));
  const sel = Math.min(active, Math.max(shown.length - 1, 0));

  function show() { setQ(""); setActive(0); setOpen(true); dialog.current?.showModal(); }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close(); else show();
      }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener(OPEN_PALETTE_EVENT, onOpen); };
  }, []);

  function go(i: Item) {
    dialog.current?.close();
    if (/^https?:/.test(i.href)) window.open(i.href, "_blank", "noopener,noreferrer");
    else if (i.href.startsWith("mailto:") || i.href.endsWith(".xml")) window.location.href = i.href;
    else router.push(i.href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((sel + 1) % Math.max(shown.length, 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((sel - 1 + shown.length) % Math.max(shown.length, 1)); }
    else if (e.key === "Enter" && shown[sel]) { e.preventDefault(); go(shown[sel]); }
  }

  return (
    <dialog ref={dialog} className="palette" aria-label="Jump to a page" onClose={() => setOpen(false)}
      onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}>
      {open && (
        <div className="palette-body">
          <input autoFocus className="palette-input" role="combobox" aria-expanded="true" aria-controls={`${id}-list`}
            aria-activedescendant={shown[sel] ? `${id}-${sel}` : undefined} aria-label="Search pages and links"
            placeholder="Jump to…" value={q} onChange={(e) => { setQ(e.target.value); setActive(0); }} onKeyDown={onKeyDown} />
          <ul id={`${id}-list`} role="listbox" aria-label="Results" className="palette-list">
            {shown.map((i, n) => (
              <li key={i.href} id={`${id}-${n}`} role="option" aria-selected={n === sel} className={n === sel ? "is-active" : undefined}
                onMouseEnter={() => setActive(n)} onClick={() => go(i)}>
                <span>{i.label}</span><span className="palette-hint">{i.hint}</span>
              </li>
            ))}
            {!shown.length && <li className="palette-empty" role="presentation">No match</li>}
          </ul>
          <p className="palette-foot">↑↓ move · Enter open · Esc close</p>
        </div>
      )}
    </dialog>
  );
}
