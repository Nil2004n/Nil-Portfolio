import type { CSSProperties } from "react";

/**
 * Decorative hero backdrop: three slowly rotating rings and a few rising particles
 * (ported from the "arcane rings" and "floating particles" layers of css/style.css).
 * Pure CSS, server-rendered, no client JS. Values are derived from the index, not
 * Math.random(), so server and client markup always match. Shown in the dark theme
 * only (--fx), hidden from assistive tech, never intercepts input, and stopped
 * entirely under prefers-reduced-motion.
 */
const COUNT = 18;
const COLORS = ["var(--accent)", "var(--gold, #d4a82a)", "var(--arcane, #b98af0)"];

const particles = Array.from({ length: COUNT }, (_, i) => {
  const size = 2 + (i % 3);
  return {
    key: i,
    style: {
      left: `${(i * 37 + 9) % 100}%`,
      width: size,
      height: size,
      background: COLORS[i % 3],
      boxShadow: `0 0 ${size * 3}px ${COLORS[i % 3]}`,
      animationDuration: `${10 + ((i * 5) % 9)}s`,
      animationDelay: `-${(i * 1.7).toFixed(1)}s`,
      ["--p-opacity" as string]: (0.35 + (i % 4) * 0.12).toFixed(2),
    } as CSSProperties,
  };
});

export default function HeroAtmosphere() {
  return (
    <div className="arcane-bg" aria-hidden="true" data-testid="hero-fx">
      <div className="arcane-rings">
        <span className="arcane-ring arcane-ring-1" />
        <span className="arcane-ring arcane-ring-2" />
        <span className="arcane-ring arcane-ring-3" />
      </div>
      {particles.map((p) => (
        <span key={p.key} className="particle" style={p.style} />
      ))}
    </div>
  );
}
