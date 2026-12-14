import { ImageResponse } from "next/og";

export const alt = "Bhuwan Suthar, backend software developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stack = ["Node.js", "Express", "PostgreSQL", "Redis", "Docker"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: "radial-gradient(ellipse at 30% 10%, #4a2580 0%, #10091a 65%)",
          color: "#fbf8ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#d1b4ff", fontWeight: 700 }}>
          Backend software developer
        </div>
        <div style={{ display: "flex", fontSize: 128, fontWeight: 700, letterSpacing: -6, marginTop: 18, lineHeight: 1 }}>
          Bhuwan&nbsp;<span style={{ color: "#c49bff" }}>Suthar</span>
        </div>
        <div style={{ fontSize: 32, color: "#c8bcd4", marginTop: 32, maxWidth: 900, lineHeight: 1.4 }}>
          REST APIs, authentication, caching, and system integrations.
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 48 }}>
          {stack.map((item) => (
            <div
              key={item}
              style={{
                fontSize: 24,
                padding: "8px 22px",
                borderRadius: 999,
                border: "1px solid #a78bfa66",
                background: "#a78bfa1a",
                color: "#ede0ff",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
