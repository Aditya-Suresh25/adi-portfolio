import { ImageResponse } from "next/og";

export const alt = "Aditya Suresh Dev Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f6f2e9", color: "#263344", fontFamily: "serif" }}>
      <div style={{ width: 1000, height: 470, display: "flex", flexDirection: "column", justifyContent: "space-between", border: "2px solid #d9d1c1", borderRadius: 32, padding: 60, background: "#fffdf8" }}>
        <div style={{ display: "flex", fontSize: 24, color: "#49677f", letterSpacing: 4 }}>ADITYA SURESH · DEVELOPER PORTFOLIO</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", fontSize: 72 }}>Aditya Suresh</div>
          <div style={{ display: "flex", fontSize: 30, color: "#66707a" }}>A personal space for projects and work</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: "#49677f" }}><span style={{ display: "flex", width: 28, height: 28, borderRadius: 20, background: "#a5b6c1" }} /> Portfolio</div>
      </div>
    </div>, size,
  );
}
