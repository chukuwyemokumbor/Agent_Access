import type { Property } from "@/data/properties";

/** Colour schemes: sky, wall, roof, accent. */
const TONES = [
  ["#ffe0c2", "#fffaf2", "#e2673a", "#0b7a55"],
  ["#d6efff", "#fff6e6", "#0b7a55", "#e2673a"],
  ["#fdf0d2", "#ffffff", "#c9502a", "#1982c4"],
  ["#e6f7ec", "#fff4e0", "#6a4c93", "#f2b33d"],
  ["#ffe3ec", "#fffaf2", "#2b8a7e", "#e2673a"],
  ["#eef6d8", "#ffffff", "#e2673a", "#0b7a55"],
];

interface Props {
  property: Pick<Property, "type" | "tone" | "title">;
  className?: string;
}

/** A small illustration of the property's exterior, drawn for its type. */
export function PropertyArt({ property, className }: Props) {
  const [sky, wall, roof, accent] = TONES[property.tone % TONES.length];
  return (
    <svg className={className} viewBox="0 0 320 200" role="img" aria-label={`Illustration of the ${property.title.toLowerCase()}`}>
      <rect width="320" height="200" fill={sky} />
      <circle cx="214" cy="40" r="16" fill="#f2b33d" opacity="0.9" />
      <rect y="160" width="320" height="40" fill="#7cc576" />
      <rect y="174" width="320" height="26" fill="#5fae5a" />
      {property.type === "Duplex" && <Duplex wall={wall} roof={roof} accent={accent} />}
      {property.type === "Bungalow" && <Bungalow wall={wall} roof={roof} accent={accent} />}
      {property.type === "Flat" && <Flats wall={wall} roof={roof} accent={accent} />}
      {property.type === "Self-contain" && <SelfContain wall={wall} roof={roof} accent={accent} />}
      {property.type === "Land" && <Land accent={accent} />}
      {property.type === "Shop" && <Shop wall={wall} roof={roof} accent={accent} />}
    </svg>
  );
}

type Colors = { wall: string; roof: string; accent: string };

const Window = ({ x, y, w = 22, h = 24 }: { x: number; y: number; w?: number; h?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" fill="#9fd8f0" />
    <rect x={x + w / 2 - 1} y={y} width="2" height={h} fill="#ffffff" opacity="0.8" />
  </g>
);

function Duplex({ wall, roof, accent }: Colors) {
  return (
    <g>
      <rect x="80" y="88" width="160" height="76" fill={wall} />
      <rect x="160" y="62" width="80" height="40" fill={wall} />
      <path d="M72 92 L120 60 L168 92Z" fill={roof} />
      <path d="M152 66 L200 36 L248 66Z" fill={roof} />
      <Window x={94} y={100} />
      <Window x={124} y={100} />
      <Window x={170} y={72} />
      <Window x={204} y={72} />
      <Window x={170} y={118} w={56} h={22} />
      <rect x="100" y="132" width="26" height="32" rx="2" fill={accent} />
    </g>
  );
}

function Bungalow({ wall, roof, accent }: Colors) {
  return (
    <g>
      <rect x="60" y="102" width="200" height="62" fill={wall} />
      <path d="M46 106 L160 58 L274 106Z" fill={roof} />
      <Window x={78} y={116} />
      <Window x={110} y={116} />
      <Window x={196} y={116} />
      <Window x={228} y={116} w={18} />
      <rect x="148" y="124" width="26" height="40" rx="2" fill={accent} />
    </g>
  );
}

function Flats({ wall, roof, accent }: Colors) {
  return (
    <g>
      <rect x="90" y="42" width="140" height="122" fill={wall} />
      <rect x="84" y="36" width="152" height="10" fill={roof} />
      {[54, 86, 118].map((y) =>
        [104, 140, 176].map((x) => <Window key={`${x}${y}`} x={x} y={y} w={26} h={22} />),
      )}
      <rect x="148" y="140" width="24" height="24" rx="2" fill={accent} />
      <rect x="90" y="78" width="140" height="3" fill={roof} opacity="0.5" />
      <rect x="90" y="110" width="140" height="3" fill={roof} opacity="0.5" />
    </g>
  );
}

function SelfContain({ wall, roof, accent }: Colors) {
  return (
    <g>
      <rect x="70" y="100" width="180" height="64" fill={wall} />
      <rect x="64" y="94" width="192" height="10" fill={roof} />
      {[84, 144, 204].map((x) => (
        <g key={x}>
          <rect x={x} y="128" width="18" height="36" rx="2" fill={accent} />
          <Window x={x + 22} y={116} w={16} h={18} />
        </g>
      ))}
    </g>
  );
}

function Land({ accent }: Pick<Colors, "accent">) {
  return (
    <g>
      <path d="M40 168 L120 132 L300 140 L250 186Z" fill="#c9a26b" opacity="0.55" />
      {[50, 90, 130, 170, 210, 250, 290].map((x) => (
        <rect key={x} x={x} y="136" width="4" height="30" fill="#8a5a2b" />
      ))}
      <rect x="48" y="142" width="248" height="3" fill="#8a5a2b" />
      <rect x="140" y="80" width="5" height="70" fill="#5b3b1d" />
      <rect x="104" y="70" width="78" height="34" rx="3" fill={accent} />
      <text x="143" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="sans-serif">
        FOR SALE
      </text>
    </g>
  );
}

function Shop({ wall, roof, accent }: Colors) {
  return (
    <g>
      <rect x="70" y="70" width="180" height="94" fill={wall} />
      <rect x="70" y="62" width="180" height="16" fill={roof} />
      {/* Striped awning */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${80 + i * 27} 92 h27 v14 a13.5 8 0 0 1 -27 0Z`}
          fill={i % 2 ? "#ffffff" : accent}
        />
      ))}
      <rect x="92" y="114" width="90" height="50" fill="#9fd8f0" />
      <rect x="192" y="118" width="40" height="46" rx="2" fill="#5c5c5c" />
      {[124, 132, 140, 148, 156].map((y) => (
        <rect key={y} x="192" y={y} width="40" height="2" fill="#7a7a7a" />
      ))}
    </g>
  );
}
