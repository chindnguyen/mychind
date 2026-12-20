import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Hey, I'm James. I build products for Shopify merchants, families and AI developers. chind.app";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (f: string) => readFile(join(process.cwd(), "assets/fonts", f));

const ACC = "#FF7A3D";
const BG = "#0B0C10";
const FG = "#F2F1EC";
const DIM = "#8A8A94";

export default async function Image() {
  const [semi, regular, mono] = await Promise.all([
    font("SpaceGrotesk-SemiBold.ttf"),
    font("SpaceGrotesk-Regular.ttf"),
    font("JetBrainsMono-Regular.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: BG,
          color: FG,
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "JetBrains Mono", fontSize: 26 }}>
          <div style={{ display: "flex" }}>
            chind<span style={{ color: ACC }}>.</span>app
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#A3A3AD", fontSize: 22 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#3DDC97" }} />
            Co-founder &amp; Head of Product · FoxEcom
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 600, lineHeight: 1.04, letterSpacing: "-0.04em" }}>
          <div>Hey, I&apos;m James.</div>
          <div style={{ color: DIM }}>I build products for</div>
          <div style={{ color: ACC, whiteSpace: "nowrap" }}>merchants, families &amp; AI devs.</div>
        </div>

        <div style={{ display: "flex", gap: 20, fontSize: 26, fontWeight: 400, color: "#B9B9C2" }}>
          <span>Foxify</span><span style={{ color: ACC }}>·</span>
          <span>FoxKit</span><span style={{ color: ACC }}>·</span>
          <span>Snapty</span><span style={{ color: ACC }}>·</span>
          <span>XFunnel</span><span style={{ color: ACC }}>·</span>
          <span>Hũ</span><span style={{ color: ACC }}>·</span>
          <span>agent/sweeper</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: semi, weight: 600, style: "normal" },
        { name: "Space Grotesk", data: regular, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
