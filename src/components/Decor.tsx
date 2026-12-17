/** Small decorative pieces shared across pages. All are aria-hidden. */

export function Checker({ className = "" }: { className?: string }) {
  return <div className={`checker ${className}`} aria-hidden="true" />;
}

export function Star({
  size = 28,
  className = "",
  style,
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={`star ${className}`}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 2c1.6 9.6 8.4 16.4 18 18-9.6 1.6-16.4 8.4-18 18-1.6-9.6-8.4-16.4-18-18C11.6 18.4 18.4 11.6 20 2Z"
        fill="var(--butter)"
        stroke="var(--green)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Flower({ size = 64, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={`flower ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
        <ellipse key={r} cx="50" cy="24" rx="13" ry="24" fill="var(--pink)" stroke="var(--pink-ink)" strokeWidth="2" transform={`rotate(${r} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="13" fill="var(--butter)" stroke="var(--green)" strokeWidth="2.5" />
    </svg>
  );
}

/** Rotating circular text badge. Rotation is disabled for reduced-motion users in CSS. */
export function SpinBadge({ text }: { text: string }) {
  return (
    <div className="spin-badge" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <path id="badge-circle" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="var(--butter)" stroke="var(--green)" strokeWidth="3" />
        <g className="spin-badge__ring">
          <text fontSize="19" fontWeight="700" letterSpacing="3" fill="var(--green)">
            <textPath href="#badge-circle">{text}</textPath>
          </text>
        </g>
        <path
          d="M100 70c2.6 15.4 13.6 26.4 29 29-15.4 2.6-26.4 13.6-29 29-2.6-15.4-13.6-26.4-29-29 15.4-2.6 26.4-13.6 29-29Z"
          fill="var(--pink)"
          stroke="var(--green)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
