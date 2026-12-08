"use client";
import { useEffect, useState } from "react";

/**
 * Types and deletes a list of phrases. The full list is always available to
 * assistive tech and is what no-JS and reduced-motion visitors see: the typing
 * is decoration only.
 */
export default function TypedRoles({ prefix, words }: { prefix: string; words: readonly string[] }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let i = 0;
    let len = words[0].length;
    let deleting = true;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (!deleting) {
        len++;
        if (len >= words[i].length) { deleting = true; setText(words[i]); t = setTimeout(tick, 2200); return; }
      } else {
        len--;
        if (len <= 0) { deleting = false; i = (i + 1) % words.length; len = 0; }
      }
      setText(words[i].slice(0, Math.max(len, 0)));
      t = setTimeout(tick, deleting ? 35 : 65);
    };
    t = setTimeout(tick, 2200);
    return () => clearTimeout(t);
  }, [words]);

  return (
    <p className="hero-roles">
      <span className="sr-only">{prefix} {words.join("; ")}.</span>
      <span aria-hidden="true">{prefix} <span className="hero-roles-text">{text}</span><span className="hero-roles-caret" /></span>
    </p>
  );
}
