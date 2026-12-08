import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Site-wide link preview (AGRW search fixes, 2026-12-08): the card shown when /for-shops or the demo is texted.
// Every route inherits it unless it has its own opengraph-image.
export const alt = "Aureon Bridge: AI receptionist for auto repair shops";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo-dhw.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#FAF7F0",
          borderBottom: "16px solid #B8860B",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={706} height={320} alt="" />
        <div style={{ marginTop: 48, fontSize: 52, fontWeight: 700, color: "#1A1A2E" }}>
          AI receptionist for auto repair shops
        </div>
      </div>
    ),
    size,
  );
}
