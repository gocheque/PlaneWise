import { ImageResponse } from "next/og";

export const alt = "PlaneWise — fiche avion par immatriculation";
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
          justifyContent: "center",
          padding: 80,
          background: "#12141a",
          color: "#eeeae3",
          fontSize: 64,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#c9a227" }}>
          PLANEWISE.IO
        </div>
        <div style={{ marginTop: 24, fontWeight: 700 }}>PlaneWise</div>
        <div style={{ marginTop: 16, fontSize: 32, color: "#9b958a" }}>
          Fiche d’un avion à partir de son immatriculation
        </div>
      </div>
    ),
    { ...size },
  );
}
