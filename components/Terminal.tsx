"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BANNER, SUGGESTIONS, complete, execute, type Line } from "@/lib/terminal/commands";

type Entry = Line & { id: number; delay: number };
let counter = 0; // React keys only; never rendered
const PROMPT = "visitor@guha:~$";
const LINK = /(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g;

/** Autolinks only http(s) URLs and email addresses found in the (trusted, scripted) output. */
function renderText(text: string) {
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.includes("@") && !part.startsWith("http") ? `mailto:${part}` : part;
    return <a key={i} href={href} {...(href.startsWith("http") ? { rel: "noopener noreferrer" } : {})}>{part}</a>;
  });
}

export default function Terminal() {
  const router = useRouter();
  const make = (lines: Line[]): Entry[] => lines.map((l, i) => ({ ...l, id: counter++, delay: Math.min(i, 14) * 28 }));
  const [entries, setEntries] = useState<Entry[]>(() => make(BANNER));
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [pos, setPos] = useState<number | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [entries]);

  function run(cmd: string) {
    const r = execute(cmd);
    if (cmd.trim()) setHistory((h) => [...h, cmd]);
    setPos(null);
    setEntries((e) => (r.clear ? [] : [...e, ...make([{ text: `${PROMPT} ${cmd}`, kind: "cmd" }, ...r.lines])]));
    if (r.theme) {
      document.documentElement.dataset.theme = r.theme;
      try { localStorage.setItem("theme", r.theme); } catch { /* storage unavailable */ }
      window.dispatchEvent(new CustomEvent("theme-set", { detail: r.theme }));
    }
    if (r.open) router.push(r.open);
    input.current?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const p = pos === null ? history.length - 1 : Math.max(0, pos - 1);
      setPos(p); setValue(history[p]);
    } else if (e.key === "ArrowDown" && pos !== null) {
      e.preventDefault();
      const p = pos + 1;
      if (p >= history.length) { setPos(null); setValue(""); } else { setPos(p); setValue(history[p]); }
    } else if (e.key === "Tab") {
      const hits = complete(value);
      if (hits.length) {
        e.preventDefault();
        if (hits.length === 1) setValue(hits[0] + " ");
        else setEntries((en) => [...en, ...make([{ text: `${PROMPT} ${value}`, kind: "cmd" }, { text: hits.join("  "), kind: "dim" }])]);
      }
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  }

  return (
    <div className="term" onClick={(e) => { if (!(e.target as HTMLElement).closest("a,button") && !window.getSelection()?.toString()) input.current?.focus(); }}>
      <div className="term-bar" aria-hidden="true"><span>● ● ●</span><span>guha — terminal</span></div>
      <div ref={log} className="term-log" role="log" aria-live="polite" aria-label="Terminal output" tabIndex={0}>
        {entries.map((l) => (
          <p key={l.id} className={`term-line ${l.kind ?? ""}`} style={{ animationDelay: `${l.delay}ms` }}>{renderText(l.text) || " "}</p>
        ))}
      </div>
      <form className="term-form" onSubmit={(e) => { e.preventDefault(); run(value); setValue(""); }}>
        <label htmlFor="term-input" className="term-prompt">{PROMPT}</label>
        <input id="term-input" ref={input} className="term-input" value={value} onChange={(e) => { setValue(e.target.value); setPos(null); }}
          onKeyDown={onKeyDown} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label="Command" placeholder="type a command, or ask a question" />
      </form>
      <div className="term-chips" role="group" aria-label="Quick commands">
        {SUGGESTIONS.map((s) => <button key={s} type="button" className="tag term-chip" aria-label={`Run ${s}`} onClick={() => { setValue(""); run(s); }}>{s}</button>)}
      </div>
    </div>
  );
}
