/* Original artwork: a fan of light, drawn in code. */
const STEPS = ["Idea", "Design", "Build", "Launch", "Support"];
const COLORS = ["#ff9a5c", "#f264a8", "#a96bff", "#6d5cff"];

export function GlowArt() {
  const rays = Array.from({ length: 33 }, (_, i) => {
    const a = Math.PI * (1 + (i + 0.5) / 33);
    const r = 250 + (i % 3) * 45;
    return { x: 600 + Math.cos(a) * r * 1.6, y: 470 + Math.sin(a) * r, c: COLORS[Math.floor(i / 8.5)] };
  });

  return (
    <section className="glow-panel" aria-label="How a project moves">
      <h2 className="h-display">
        From first idea <span>to a live product.</span>
      </h2>
      <svg viewBox="0 0 1200 480" aria-hidden="true">
        {rays.map((p, i) => (
          <g key={i}>
            <path d={`M600 480Q600 ${p.y + 60} ${p.x} ${p.y}`} fill="none" stroke={p.c} strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx={p.x} cy={p.y} r="16" fill={p.c} fillOpacity="0.18" />
            <circle cx={p.x} cy={p.y} r="5" fill={p.c} />
          </g>
        ))}
      </svg>
      <ol>
        {STEPS.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </section>
  );
}
