"use client";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.theme as Theme | undefined;
    const t: Theme = current ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    // Sync React state to the theme the pre-paint script already applied.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(t);
  }, []);

  useEffect(() => {
    // The terminal's `theme` command changes the theme from outside this component.
    const onSet = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener("theme-set", onSet);
    return () => window.removeEventListener("theme-set", onSet);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage unavailable */ }
    setTheme(next);
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle}
      aria-label={theme ? `Switch to ${theme === "dark" ? "light" : "dark"} theme` : "Toggle theme"}>
      {theme === "dark" ? "Light" : theme === "light" ? "Dark" : "Theme"}
    </button>
  );
}
