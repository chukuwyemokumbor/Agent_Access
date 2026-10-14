/** A bright illustrated duplex with palm trees: the hero image. Pure SVG, no downloads. */
export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 520 440" role="img" aria-label="Illustration of a modern duplex with palm trees">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd8a8" />
          <stop offset="1" stopColor="#fdf0d2" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="500" height="420" rx="36" fill="url(#sky)" />
      <circle cx="400" cy="100" r="46" fill="#f2b33d" />
      {/* Ground */}
      <path d="M10 350 Q260 320 510 350 V394 a36 36 0 0 1-36 36 H46 a36 36 0 0 1-36-36Z" fill="#7cc576" />
      <path d="M10 372 Q260 350 510 372 V394 a36 36 0 0 1-36 36 H46 a36 36 0 0 1-36-36Z" fill="#5fae5a" />
      {/* Duplex */}
      <rect x="130" y="196" width="250" height="158" fill="#fffaf2" />
      <rect x="250" y="150" width="130" height="70" fill="#fffaf2" />
      <path d="M118 202 L190 150 L262 202Z" fill="#e2673a" />
      <path d="M238 156 L315 110 L392 156Z" fill="#c9502a" />
      <rect x="130" y="276" width="250" height="10" fill="#f4ede2" />
      {/* Windows */}
      {[
        [150, 214],
        [200, 214],
        [270, 170],
        [320, 170],
        [270, 230],
        [320, 230],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <rect x={x} y={y} width="38" height="40" rx="4" fill="#9fd8f0" />
          <rect x={x + 18} y={y} width="2" height="40" fill="#fffaf2" />
        </g>
      ))}
      {/* Door and steps */}
      <rect x="170" y="296" width="44" height="58" rx="4" fill="#0b7a55" />
      <circle cx="205" cy="326" r="3" fill="#f2b33d" />
      <rect x="262" y="300" width="96" height="38" rx="4" fill="#9fd8f0" />
      <rect x="160" y="352" width="64" height="8" rx="2" fill="#e8dccb" />
      {/* Palm trees */}
      <Palm x={78} />
      <Palm x={448} flip />
      {/* Bushes */}
      <ellipse cx="128" cy="356" rx="30" ry="16" fill="#3f9a4a" />
      <ellipse cx="392" cy="356" rx="34" ry="18" fill="#3f9a4a" />
    </svg>
  );
}

function Palm({ x, flip = false }: { x: number; flip?: boolean }) {
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} 0) scale(${s} 1)`}>
      <path d="M0 360 C6 300 4 250 14 200" stroke="#8a5a2b" strokeWidth="9" fill="none" strokeLinecap="round" />
      {[-60, -25, 10, 45, 80].map((a) => (
        <ellipse key={a} cx="14" cy="200" rx="42" ry="9" fill="#2f8f46" transform={`rotate(${a} 14 200) translate(30 0)`} />
      ))}
    </g>
  );
}
