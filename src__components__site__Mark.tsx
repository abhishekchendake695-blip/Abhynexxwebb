/* ABHYNEXX TECH split "A" mark. */

export function Mark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="ABHYNEXX TECH" className={`split ${className}`}>
      {/* an "A" cut into two halves that part and rejoin */}
      <path className="split-l" fill="var(--c-blue)" d="M3 58 27 6h8v14L22 49l-4 9z" />
      <path className="split-r" fill="currentColor" d="M38 6l23 52H46l-4-10H27l4-10h7l-3-8V6z" />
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
