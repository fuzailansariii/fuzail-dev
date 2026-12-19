import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Face crop inside the 1024px public/Avatar.png (same crop as the About ASCII avatar).
const CROP = { x: 152, y: 40, size: 720 };

// Renders the avatar face as a square PNG. round = circle with a clear background (tab icon).
export async function avatarIcon(px: number, round: boolean) {
  const png = await readFile(join(process.cwd(), "public", "Avatar.png"));
  const src = `data:image/png;base64,${png.toString("base64")}`;
  const scale = px / CROP.size;

  return new ImageResponse(
    (
      <div
        style={{
          width: px,
          height: px,
          display: "flex",
          position: "relative",
          overflow: "hidden",
          borderRadius: round ? "50%" : 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={src}
          width={1024 * scale}
          height={1024 * scale}
          style={{ position: "absolute", left: -CROP.x * scale, top: -CROP.y * scale }}
        />
      </div>
    ),
    { width: px, height: px },
  );
}
