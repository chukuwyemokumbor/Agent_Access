import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

interface Props {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge?: string;
  brand: string;
}

/** Shared layout for social preview images (WhatsApp, Facebook, X, LinkedIn). */
export function ogImage({ eyebrow, title, subtitle, badge, brand }: Props) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #fbf7f0 0%, #fde7dc 60%, #fdf0d2 100%)",
          color: "#1c1917",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#0b7a55",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 36,
              fontWeight: 800,
            }}
          >
            ⌂
          </div>
          <div style={{ fontSize: 34, fontWeight: 800 }}>{brand}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            {badge && (
              <div
                style={{
                  padding: "8px 22px",
                  borderRadius: 999,
                  background: badge === "For sale" ? "#e2673a" : "#0b7a55",
                  color: "#fff",
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                {badge}
              </div>
            )}
            <div style={{ fontSize: 28, color: "#57534e", fontWeight: 600 }}>{eyebrow}</div>
          </div>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#075c40" }}>{subtitle}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
