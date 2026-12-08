"use client";
import { useRef, useState } from "react";

/** Terminal-style frame around a code block, with a copy button. Wrapper only: the <pre> still scrolls inside itself. */
export default function CodeBlock({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText ?? "");
      setState("copied");
    } catch {
      setState("failed"); // e.g. clipboard blocked or an insecure (non-HTTPS) origin
    }
    setTimeout(() => setState("idle"), 1500);
  }
  return (
    <div className="codeblock">
      <button type="button" className="copy-btn" onClick={copy} aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy"}<span className="sr-only"> code</span></button>
      <pre ref={ref}>{children}</pre>
    </div>
  );
}
