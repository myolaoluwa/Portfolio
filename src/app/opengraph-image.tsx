import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt =
  "DelighTech — Digital products that take flight. A studio above the clouds at sunrise.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const scene = await readFile(
    path.join(process.cwd(), "src/app/studio-social.jpg"),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "66px",
        backgroundColor: "#13271f",
        backgroundImage:
          "url(data:image/jpeg;base64," + scene.toString("base64") + ")",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 36, letterSpacing: -2 }}>
        DelighTech
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 112,
          fontSize: 76,
          lineHeight: 1.07,
          fontWeight: 700,
          letterSpacing: -4,
        }}
      >
        <div>Digital products</div>
        <div style={{ color: "#d0f766" }}>that take flight.</div>
      </div>
      <div style={{ fontSize: 22, marginTop: 32 }}>
        Websites, apps and AI automation
      </div>
    </div>,
    size,
  );
}
