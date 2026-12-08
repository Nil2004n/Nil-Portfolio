"use client";
import { useEffect } from "react";

/** Moves a soft glow under the mouse on project cards. Pointer devices only; purely decorative. */
export default function Spotlight() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const row = (e.target as Element | null)?.closest?.(".rows.cards .row") as HTMLElement | null;
      if (!row) return;
      const r = row.getBoundingClientRect();
      row.style.setProperty("--mx", `${e.clientX - r.left}px`);
      row.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
