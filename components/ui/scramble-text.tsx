"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = LOWER.toUpperCase();
const TICK = 38; // ms between new random letters at the writing edge (original speed)
const EDGE = 2; // letters shuffling at the edge

const randomIndexes = () => Array.from({ length: EDGE }, () => Math.floor(Math.random() * 26));

// Letters at the edge show a random letter of the same case. Spaces and symbols stay as they are.
const shuffled = (ch: string, n: number) =>
  /[a-z]/.test(ch) ? LOWER[n] : /[A-Z]/.test(ch) ? UPPER[n] : ch;

// Seconds a text takes to write: about 33ms per letter (the original speed), at least 0.25s.
// Use it to start the next piece of text right after this one.
export const writeDuration = (text: string) => Math.max(text.length * 0.033, 0.25);

interface ScrambleTextProps {
  text: string;
  // "view" waits until the text scrolls into view, "mount" starts on page load.
  trigger?: "view" | "mount";
  // Seconds to wait before writing starts.
  delay?: number;
  className?: string;
}

// Writes the text left to right; the letters at the writing edge shuffle before they settle.
// Unwritten letters stay in the layout (invisible), so nothing jumps while it writes.
export default function ScrambleText({ text, trigger = "view", delay = 0, className }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduceMotion = useReducedMotion();
  const [written, setWritten] = useState(0);
  const [noise, setNoise] = useState<number[]>([]);
  const start = trigger === "mount" || inView;
  const done = reduceMotion || written >= text.length;

  useEffect(() => {
    if (!start || reduceMotion) return;
    let last = 0;
    const controls = animate(0, text.length, {
      duration: writeDuration(text),
      delay,
      ease: "linear",
      onUpdate: (v) => {
        // Also called while waiting out the delay (v = 0): stay hidden until writing starts.
        if (v <= 0) return;
        setWritten(Math.floor(v));
        const now = performance.now();
        if (now - last > TICK) {
          last = now;
          setNoise(randomIndexes());
        }
      },
      onComplete: () => setWritten(text.length),
    });
    return () => controls.stop();
  }, [start, reduceMotion, text, delay]);

  const running = start && noise.length > 0;
  const edge = Array.from(text.slice(written, written + EDGE), (ch, i) => shuffled(ch, noise[i] ?? 0)).join("");

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {done ? (
        <span aria-hidden="true">{text}</span>
      ) : (
        <span aria-hidden="true">
          {text.slice(0, written)}
          <span className={running ? undefined : "scramble-hidden opacity-0"}>{edge}</span>
          <span className="scramble-hidden opacity-0">{text.slice(written + EDGE)}</span>
        </span>
      )}
      {/* Without JS the text never writes in, so show it. */}
      <noscript>
        <style>{`.scramble-hidden{opacity:1!important}`}</style>
      </noscript>
    </span>
  );
}
