import { ImageResponse } from "next/og";

export const alt = "PlaneWise.io — aircraft registration lookup";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f4f7fb",
          color: "#1c2430",
        }}
      >
        <div
          style={{
            width: 88,
            height: 112,
            borderRadius: 999,
            background: "#2F7BFF",
            marginBottom: 28,
          }}
        />
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: "#2F7BFF",
            letterSpacing: -2,
          }}
        >
          PlaneWise.io
        </div>
        <div style={{ marginTop: 16, fontSize: 28, color: "#6b7380" }}>
          Look up any aircraft registration
        </div>
      </div>
    ),
    { ...size },
  );
}
