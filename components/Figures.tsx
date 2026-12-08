/** Simple conceptual illustrations using only CV-supported details. */
function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g aria-hidden="true">
      <line className="fig-line" x1={x1} y1={y} x2={x2 - 6} y2={y} />
      <polygon className="fig-head" points={`${x2},${y} ${x2 - 8},${y - 4} ${x2 - 8},${y + 4}`} />
    </g>
  );
}

function Box({ x, title, sub }: { x: number; title: string; sub: string }) {
  return (
    <g>
      <rect className="fig-box" x={x} y={30} width={130} height={64} rx={2} />
      <text className="fig-text" x={x + 65} y={58} textAnchor="middle">{title}</text>
      <text className="fig-sub" x={x + 65} y={76} textAnchor="middle">{sub}</text>
    </g>
  );
}

export function PinacaFigure() {
  return (
    <figure>
      <svg viewBox="0 0 640 124" role="img"
        aria-label="Illustration: local events are classified with Ollama on a Raspberry Pi, logged in SQLite, and managed remotely through Cloudflare.">
        <Box x={10} title="Local events" sub="on the device" />
        <Arrow x1={140} x2={170} y={62} />
        <Box x={170} title="Classify" sub="Ollama" />
        <Arrow x1={300} x2={330} y={62} />
        <Box x={330} title="Event log" sub="SQLite" />
        <Arrow x1={460} x2={490} y={62} />
        <Box x={490} title="Remote mgmt" sub="Cloudflare" />
      </svg>
      <figcaption>Project illustration on a Raspberry Pi, not an exact production architecture.</figcaption>
    </figure>
  );
}

export function TrinityFigure() {
  return (
    <figure>
      <svg viewBox="0 0 520 124" role="img"
        aria-label="Illustration: a Docker build produces a bootable ISO, which is validated in QEMU.">
        <Box x={10} title="Docker build" sub="automated" />
        <Arrow x1={140} x2={185} y={62} />
        <Box x={185} title="Bootable ISO" sub="Debian-based" />
        <Arrow x1={315} x2={360} y={62} />
        <Box x={360} title="QEMU" sub="validation" />
      </svg>
      <figcaption>Project illustration of the build and validation workflow. No public release is implied.</figcaption>
    </figure>
  );
}
