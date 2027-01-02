/* Original artwork and sections, drawn in code. */
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* Lines of light that part and rejoin over the hero. */
export function SplitLines() {
  return (
    <svg className="splitlines" viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">
      {[-1, 1].map((dir) => (
        <g key={dir} className={dir < 0 ? "up" : "down"}>
          {range(9).map((i) => (
            <path key={i} d={`M0 380C250 380 ${380 + i * 8} 370 ${520 + i * 6} ${320 + dir * i * 14}S720 ${270 + dir * (60 + i * 18)} 800 ${260 + dir * (80 + i * 20)}`} />
          ))}
        </g>
      ))}
    </svg>
  );
}

const STAGES = [
  ["Understand", "We map the problem, the users and the limits."],
  ["Design", "Screens and data model are agreed before code."],
  ["Build", "Working software in short, visible steps."],
  ["Support", "Fixes, updates and monitoring after launch."],
];
const HABITS = ["Clear scope", "Regular demos", "Written updates", "Clean handover"];

export function ProgressWave() {
  return (
    <section className="show dark">
      <h2 className="h-display">You see steady <span>progress.</span></h2>
      <svg className="wave" viewBox="0 0 800 240" aria-hidden="true">
        {range(22).map((i) => (
          <path key={i} d={`M0 ${70 + i * 5}C200 ${-20 + i * 11} 330 ${250 - i * 7} 500 ${120 + i * 2}S700 ${20 + i * 9} 800 ${50 + i * 6}`} />
        ))}
      </svg>
    </section>
  );
}

export function TeamOrbit() {
  return (
    <section className="show dark split2">
      <svg className="orbit" viewBox="0 0 400 400" aria-hidden="true">
        {range(16).map((i) => (
          <ellipse key={i} cx="200" cy="200" rx={170 - i * 7} ry={140 - i * 4} transform={`rotate(${i * 11} 200 200)`} />
        ))}
        <circle cx="200" cy="200" r="26" fill="#fff" />
      </svg>
      <div>
        <h2 className="h-display">Your team works <span>with ours.</span></h2>
        <ul>{HABITS.map((h) => <li key={h}>{h}</li>)}</ul>
      </div>
    </section>
  );
}

export function ConceptCards() {
  return (
    <section className="show dark">
      <h2 className="h-display">From concept <span>to completion.</span></h2>
      <div className="arches">
        {STAGES.map(([t, d]) => (
          <article key={t}><h3>{t}</h3><p>{d}</p></article>
        ))}
      </div>
    </section>
  );
}

export function ServiceFan() {
  return (
    <section className="show light">
      <h2 className="h-display">Continuous service, <span>one team.</span></h2>
      <svg viewBox="0 0 800 260" aria-hidden="true">
        {range(41).map((i) => {
          const a = Math.PI * (1 + i / 40);
          const r = i % 2 ? 230 : 180;
          const x = 400 + Math.cos(a) * r * 1.6;
          const y = 250 + Math.sin(a) * r;
          const c = `hsl(${(250 + i * 3) % 360} 85% 62%)`;
          return (
            <g key={i}>
              <line x1="400" y1="250" x2={x} y2={y} stroke={c} strokeOpacity="0.3" />
              <circle cx={x} cy={y} r={i % 3 ? 5 : 9} fill={c} />
            </g>
          );
        })}
      </svg>
    </section>
  );
}
