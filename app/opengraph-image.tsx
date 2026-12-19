import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link preview card (WhatsApp, LinkedIn, X, Slack...). Built once at build time.
export const alt = "Mohd Fuzail Ansari, full-stack developer. Turning ideas into products people pay for.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CROP = { x: 152, y: 40, size: 720 };

// Google Fonts sends a .ttf (which the image renderer needs) when asked for only these letters.
async function jetBrains(weight: number, text: string) {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@${weight}&text=${encodeURIComponent(text)}`)
  ).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("JetBrains Mono font not found");
  return (await fetch(url)).arrayBuffer();
}

export default async function Image() {
  const name = "Mohd Fuzail Ansari";
  const role = "Full-stack developer";
  const line1 = "Turning ideas into";
  const line2 = "products people pay for";
  const foot = "available for work · fuzail-dev.vercel.app";

  const png = await readFile(join(process.cwd(), "public", "Avatar.png"));
  const avatar = `data:image/png;base64,${png.toString("base64")}`;
  const face = 300;
  const scale = face / CROP.size;
  const all = name + role + line1 + line2 + foot;
  const [regular, bold] = await Promise.all([jetBrains(400, all), jetBrains(700, all)]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 88px",
          background: "#000000",
          color: "#f4f4f5",
          fontFamily: "JetBrains Mono",
        }}
      >
        <div
          style={{
            width: face,
            height: face,
            flexShrink: 0,
            display: "flex",
            position: "relative",
            overflow: "hidden",
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.14)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={avatar}
            width={1024 * scale}
            height={1024 * scale}
            style={{ position: "absolute", left: -CROP.x * scale, top: -CROP.y * scale }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, fontWeight: 700 }}>{name}</div>
          <div style={{ fontSize: 22, color: "#9a9aa2", marginTop: 6 }}>{role}</div>
          <div style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.2, marginTop: 40 }}>{line1}</div>
          <div style={{ fontSize: 46, fontWeight: 700, lineHeight: 1.2, color: "#d4d4d8" }}>{line2}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 44, fontSize: 20, color: "#83838b" }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: "#22c55e" }} />
            <span>available for work</span>
            <span style={{ color: "#52525b" }}>·</span>
            <span>fuzail-dev.vercel.app</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "JetBrains Mono", data: regular, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
