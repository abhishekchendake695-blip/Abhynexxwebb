/* ABHYNEXX TECH identity mark — drawn as vector so it scales, reverses and
   recolours cleanly. Reads as an "A" (ascending signal) with a detached
   nexus node acting as the crossbar. */

export function Mark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="ABHYNEXX TECH"
      className={className}
    >
      <defs>
        <linearGradient id="anx-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d9b56a" />
          <stop offset="55%" stopColor="#8a6a2a" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      {/* ascending chevron: the A */}
      <path
        d="M4.5 43.5 L23.2 4.6 C23.6 3.8 24.7 3.8 25.1 4.6 L43.8 43.5 H34.6 L24.1 21.2 L13.7 43.5 Z"
        fill="url(#anx-g)"
      />
      {/* detached nexus node — the crossbar */}
      <rect x="18.4" y="27.4" width="11.4" height="5.4" rx="1.1" fill="currentColor" />
      {/* signal dot above the apex */}
      <circle cx="24.15" cy="30.9" r="1.9" fill="#8b5cf6" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-baseline gap-1.5 ${className}`}>
      <span
        className="font-display font-extrabold tracking-[-0.04em] text-ink"
        style={{ fontSize: "1.02rem" }}
      >
        ABHYNEXX
      </span>
      <span
        className="font-mono font-medium tracking-[0.26em] text-blue-soft"
        style={{ fontSize: "0.62rem" }}
      >
        TECH
      </span>
    </span>
  );
}

export function LogoLockup({ size = 32 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5 text-ink">
      <Mark size={size} />
      <Wordmark />
    </span>
  );
}
