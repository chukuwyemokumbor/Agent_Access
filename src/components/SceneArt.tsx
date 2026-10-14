import type { Property } from "@/data/properties";
import { PropertyArt } from "./PropertyArt";

export type Scene = "exterior" | "living" | "bedroom" | "kitchen" | "plot" | "road" | "shopfront";

export const SCENE_LABEL: Record<Scene, string> = {
  exterior: "Exterior",
  living: "Living room",
  bedroom: "Bedroom",
  kitchen: "Kitchen",
  plot: "The plot",
  road: "Access road",
  shopfront: "Inside the shop",
};

/** Which pictures a listing's gallery shows, based on its type. */
export function scenesFor(p: Pick<Property, "type">): Scene[] {
  if (p.type === "Land") return ["exterior", "plot", "road"];
  if (p.type === "Shop") return ["exterior", "shopfront"];
  if (p.type === "Self-contain") return ["exterior", "bedroom", "kitchen"];
  return ["exterior", "living", "bedroom", "kitchen"];
}

const WALLS = ["#fde7dc", "#e1f3ec", "#fdf0d2", "#ece6ff", "#ffe3ec", "#eef6d8"];
const ACCENTS = ["#0b7a55", "#e2673a", "#1982c4", "#6a4c93", "#2b8a7e", "#e2673a"];

interface Props {
  property: Pick<Property, "type" | "tone" | "title">;
  scene: Scene;
  className?: string;
}

/** One illustrated "photo" of a listing. Replace with real photos before going live. */
export function SceneArt({ property, scene, className }: Props) {
  if (scene === "exterior") return <PropertyArt property={property} className={className} />;
  const wall = WALLS[property.tone % WALLS.length];
  const accent = ACCENTS[property.tone % ACCENTS.length];
  const label = `Illustration: ${SCENE_LABEL[scene].toLowerCase()} of the ${property.title.toLowerCase()}`;

  return (
    <svg className={className} viewBox="0 0 320 200" role="img" aria-label={label}>
      {scene === "living" && <Living wall={wall} accent={accent} />}
      {scene === "bedroom" && <Bedroom wall={wall} accent={accent} />}
      {scene === "kitchen" && <Kitchen wall={wall} accent={accent} />}
      {scene === "plot" && <Plot accent={accent} />}
      {scene === "road" && <Road />}
      {scene === "shopfront" && <ShopInside wall={wall} accent={accent} />}
    </svg>
  );
}

type C = { wall: string; accent: string };

const Floor = () => (
  <>
    <rect y="150" width="320" height="50" fill="#d9b48a" />
    {[0, 40, 80, 120, 160, 200, 240, 280].map((x) => (
      <rect key={x} x={x} y="150" width="1.5" height="50" fill="#c79d70" />
    ))}
  </>
);

const RoomWindow = ({ x }: { x: number }) => (
  <g>
    <rect x={x} y="34" width="70" height="60" rx="3" fill="#ffffff" />
    <rect x={x + 5} y="39" width="60" height="50" fill="#9fd8f0" />
    <rect x={x + 34} y="39" width="2" height="50" fill="#ffffff" />
    <circle cx={x + 50} cy="54" r="8" fill="#f2b33d" opacity="0.8" />
  </g>
);

function Living({ wall, accent }: C) {
  return (
    <g>
      <rect width="320" height="150" fill={wall} />
      <Floor />
      <RoomWindow x={200} />
      <rect x="40" y="40" width="70" height="46" rx="3" fill="#ffffff" />
      <rect x="45" y="45" width="60" height="36" fill={accent} opacity="0.85" />
      <circle cx="62" cy="58" r="8" fill="#f2b33d" />
      {/* Sofa */}
      <rect x="40" y="112" width="150" height="40" rx="10" fill={accent} />
      <rect x="40" y="98" width="150" height="26" rx="10" fill={accent} opacity="0.85" />
      <rect x="34" y="108" width="16" height="44" rx="6" fill={accent} />
      <rect x="180" y="108" width="16" height="44" rx="6" fill={accent} />
      <rect x="62" y="104" width="30" height="20" rx="5" fill="#f2b33d" />
      {/* Coffee table and plant */}
      <rect x="210" y="146" width="70" height="8" rx="3" fill="#8a5a2b" />
      <rect x="216" y="154" width="4" height="16" fill="#8a5a2b" />
      <rect x="270" y="154" width="4" height="16" fill="#8a5a2b" />
      <rect x="288" y="128" width="18" height="24" rx="3" fill="#e2673a" />
      <circle cx="297" cy="118" r="14" fill="#3f9a4a" />
    </g>
  );
}

function Bedroom({ wall, accent }: C) {
  return (
    <g>
      <rect width="320" height="150" fill={wall} />
      <Floor />
      <RoomWindow x={220} />
      {/* Bed */}
      <rect x="50" y="80" width="12" height="80" rx="3" fill="#8a5a2b" />
      <rect x="50" y="76" width="150" height="40" rx="8" fill="#8a5a2b" />
      <rect x="58" y="112" width="160" height="34" rx="6" fill="#ffffff" />
      <rect x="110" y="112" width="108" height="34" rx="6" fill={accent} />
      <rect x="66" y="100" width="36" height="16" rx="6" fill="#ffffff" />
      <rect x="58" y="146" width="160" height="10" fill="#c79d70" />
      {/* Bedside lamp */}
      <rect x="18" y="122" width="26" height="30" rx="3" fill="#ffffff" />
      <rect x="29" y="104" width="4" height="18" fill="#8a5a2b" />
      <path d="M20 106 L42 106 L37 92 L25 92Z" fill="#f2b33d" />
    </g>
  );
}

function Kitchen({ wall, accent }: C) {
  return (
    <g>
      <rect width="320" height="150" fill={wall} />
      <Floor />
      {/* Upper cabinets */}
      {[30, 90, 210, 270].map((x) => (
        <rect key={x} x={x} y="28" width="54" height="40" rx="3" fill={accent} />
      ))}
      <RoomWindow x={138} />
      {/* Counter */}
      <rect x="20" y="104" width="280" height="10" fill="#ffffff" />
      <rect x="24" y="114" width="272" height="44" fill={accent} opacity="0.9" />
      {[60, 128, 196, 264].map((x) => (
        <rect key={x} x={x} y="130" width="14" height="3" rx="1.5" fill="#ffffff" />
      ))}
      {/* Cooker and pot */}
      <rect x="150" y="96" width="40" height="8" fill="#5c5c5c" />
      <rect x="156" y="82" width="28" height="14" rx="3" fill="#e2673a" />
      {/* Fridge */}
      <rect x="250" y="70" width="44" height="88" rx="4" fill="#ffffff" stroke="#e0d6c8" />
      <rect x="250" y="102" width="44" height="2" fill="#e0d6c8" />
    </g>
  );
}

function Plot({ accent }: Pick<C, "accent">) {
  return (
    <g>
      <rect width="320" height="200" fill="#bfe3a8" />
      {/* Aerial view: a plot outlined with beacons */}
      <rect x="70" y="40" width="180" height="120" fill="#d6b98a" stroke="#8a5a2b" strokeWidth="3" strokeDasharray="8 6" />
      {[
        [70, 40],
        [250, 40],
        [70, 160],
        [250, 160],
      ].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x - 6} y={y - 6} width="12" height="12" fill={accent} />
      ))}
      <text x="160" y="104" textAnchor="middle" fontSize="16" fontWeight="700" fill="#5b3b1d" fontFamily="sans-serif">
        600 m²
      </text>
      <circle cx="30" cy="40" r="16" fill="#3f9a4a" />
      <circle cx="290" cy="170" r="18" fill="#3f9a4a" />
    </g>
  );
}

function Road() {
  return (
    <g>
      <rect width="320" height="200" fill="#d6efff" />
      <rect y="110" width="320" height="90" fill="#7cc576" />
      <path d="M120 200 L150 110 L170 110 L200 200Z" fill="#5c5c5c" />
      {[120, 140, 165, 190].map((y, i) => (
        <rect key={y} x={158 - i} y={y} width={4 + i * 2} height={8 + i * 3} fill="#ffffff" />
      ))}
      {[40, 90, 240, 290].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="80" width="4" height="34" fill="#8a5a2b" />
          <circle cx={x} cy="76" r="14" fill="#3f9a4a" />
        </g>
      ))}
    </g>
  );
}

function ShopInside({ wall, accent }: C) {
  return (
    <g>
      <rect width="320" height="150" fill={wall} />
      <Floor />
      {/* Shelves */}
      {[40, 74, 108].map((y) => (
        <g key={y}>
          <rect x="30" y={y + 22} width="150" height="5" fill="#8a5a2b" />
          {[38, 62, 86, 110, 134, 158].map((x, i) => (
            <rect key={x} x={x} y={y} width="16" height="22" rx="2" fill={i % 2 ? accent : "#f2b33d"} />
          ))}
        </g>
      ))}
      {/* Counter */}
      <rect x="200" y="104" width="100" height="50" rx="4" fill={accent} />
      <rect x="196" y="98" width="108" height="8" rx="2" fill="#ffffff" />
      <rect x="230" y="84" width="30" height="14" rx="2" fill="#5c5c5c" />
    </g>
  );
}
