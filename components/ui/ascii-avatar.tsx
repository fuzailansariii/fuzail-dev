"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

const AVATAR = "/Avatar.png";
// Square crop around the face in the 1024px avatar.
const CROP = { x: 152, y: 40, size: 720 };
const RAMP = " .:-=+*#%@";

type Cell = { ch: string; rgb: string };

// The avatar drawn with text characters (brighter pixel = denser character).
// Starts blue, then after `fillAfter` ms the real colours fill in as a wave from the top left.
export default function AsciiAvatar({ cols, fillAfter }: { cols: number; fillAfter: number }) {
  const [rows, setRows] = useState<Cell[][]>([]);
  const [filled, setFilled] = useState(false);
  const ref = useRef<HTMLPreElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const height = Math.round(cols / 2);

  useEffect(() => {
    const img = new Image();
    img.src = AVATAR;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = cols;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, CROP.x, CROP.y, CROP.size, CROP.size, 0, 0, cols, height);
      const { data } = ctx.getImageData(0, 0, cols, height);
      const out: Cell[][] = [];
      for (let y = 0; y < height; y++) {
        const row: Cell[] = [];
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
          const light = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          row.push({ ch: RAMP[Math.min(RAMP.length - 1, Math.floor(light * RAMP.length))], rgb: `rgb(${r},${g},${b})` });
        }
        out.push(row);
      }
      setRows(out);
    };
  }, [cols, height]);

  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(() => setFilled(true), fillAfter);
    return () => clearTimeout(id);
  }, [fillAfter, inView]);

  return (
    <pre
      ref={ref}
      aria-hidden="true"
      className="font-[inherit] text-[7px] leading-[7px] text-[#7aa2f7]"
      style={{ width: cols * 4.2, minHeight: height * 7 }}
    >
      {rows.map((row, y) => (
        <span key={y} className="block">
          {row.map(({ ch, rgb }, x) => (
            <span
              key={x}
              className="transition-colors duration-500"
              style={{ color: filled ? rgb : undefined, transitionDelay: `${(x + y * 2) * 14}ms` }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </pre>
  );
}
