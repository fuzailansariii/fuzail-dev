"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const POOL = "#$%&*+-/<>?@[]{}01abcdef";

interface ScrambleTextProps {
  text: string;
  // "view" waits until the text scrolls into view, "mount" starts on page load.
  trigger?: "view" | "mount";
  className?: string;
}

// Random characters settle into the real text, left to right. Server HTML already shows the real text.
export default function ScrambleText({ text, trigger = "view", className }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const start = trigger === "mount" || inView;

  useEffect(() => {
    if (!start || reduceMotion) return;
    let frame = 0;
    const id = setInterval(() => {
      frame += 1.15;
      if (frame > text.length + 3) {
        clearInterval(id);
        setDisplay(text);
        return;
      }
      setDisplay(
        Array.from(text, (ch, i) =>
          ch === " " || i < frame - 2 ? ch : POOL[Math.floor(Math.random() * POOL.length)],
        ).join(""),
      );
    }, 38);
    return () => clearInterval(id);
  }, [start, reduceMotion, text]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
