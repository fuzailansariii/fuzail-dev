"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import AsciiAvatar from "./ascii-avatar";
import LiveClock from "./live-clock";

export type NeofetchFact = { label: string; value: string };

// Soft terminal palette (dark in both site themes, like a real terminal app).
const ANSI = ["#1f2335", "#f7768e", "#9ece6a", "#e0af68", "#7aa2f7", "#bb9af7", "#7dcfff", "#c0caf5"];

// Timeline: type the command, then print the output.
const COMMAND = "whoami --verbose";
const TYPE_START = 0.5;
// Uneven gaps between keys, like a person typing, with a short pause at the space.
const KEY_GAPS = [...COMMAND].map((c, i) => (c === " " ? 0.18 : 0.045 + ((i * 7) % 5) * 0.014));
// When each letter appears (s).
const KEY_AT = KEY_GAPS.reduce<number[]>((at, gap) => [...at, (at.at(-1) ?? TYPE_START) + gap], []);
const OUT = KEY_AT[KEY_AT.length - 1] + 0.35;
const STEP = 0.07;
// Art sweeps in column by column, like pixels being drawn.
const sweep: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: {
    clipPath: "inset(0 0% 0 0)",
    transition: { delay: OUT, duration: 0.7, ease: (t: number) => Math.floor(t * 24) / 24 },
  },
};
const line: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.12 } },
};
const column = (delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: STEP, delayChildren: delay } },
});
const after = (delay: number): Variants => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { delay, duration: 0.15 } },
});

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function Prompt({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <span className="font-bold text-[#9ece6a]">guest@portfolio</span>
      <span className="text-[#c0caf5]">:</span>
      <span className="font-bold text-[#7aa2f7]">~</span>
      <span className="text-[#c0caf5]">$</span> {children}
    </>
  );
}

function Cursor({ blink }: { blink: boolean }) {
  return (
    <motion.span
      aria-hidden="true"
      className="inline-block h-[1.15em] w-[0.6em] translate-y-[0.22em] bg-[#c0caf5]"
      animate={blink ? { opacity: [1, 1, 0, 0] } : undefined}
      transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
    />
  );
}

// A macOS-style terminal that types a command and prints a neofetch screen when scrolled into view.
export default function Neofetch({ title, facts }: { title: string; facts: NeofetchFact[] }) {
  const reduce = useReducedMotion();
  const [typedCount, setTypedCount] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  // header + divider + facts + status + 2 swatch rows
  const endDelay = OUT + 0.1 + (facts.length + 5) * STEP + 0.25;

  const onEnter = () => {
    if (reduce) return setTypedCount(COMMAND.length);
    timers.current = KEY_AT.map((at, i) => setTimeout(() => setTypedCount(i + 1), at * 1000));
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#2a2a30] bg-[#101014] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
      {/* Title bar */}
      <div className="relative flex items-center gap-2 border-b border-black/60 bg-[#1c1c21] px-3.5 py-2.5">
        <i className="size-3 rounded-full bg-[#ff5f57]" />
        <i className="size-3 rounded-full bg-[#febc2e]" />
        <i className="size-3 rounded-full bg-[#28c840]" />
        <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[11.5px] text-[#9a9aa5]">
          ~ (zsh)
        </span>
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        onViewportEnter={onEnter}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        className="overflow-x-auto px-4 py-3.5 text-[12.5px] leading-[1.6] text-[#c0caf5] sm:px-5 sm:py-4 sm:text-[13px]"
      >
        <div className="text-[#6b7089]">
          Local time in India: <LiveClock className="tabular-nums" /> IST
        </div>

        <div className="relative">
          <Prompt>
            {COMMAND.slice(0, typedCount)}
            <noscript>{COMMAND}</noscript>
            {/* Cursor moves with the typing: blinks while waiting, solid while typing, gone when output prints. */}
            <motion.span
              variants={{ hidden: { opacity: 1 }, show: { opacity: 0, transition: { delay: OUT, duration: 0 } } }}
              className="inline-block"
            >
              <Cursor blink={typedCount === 0 && !reduce} />
            </motion.span>
          </Prompt>
        </div>

        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:gap-9">
          <motion.div variants={sweep} className="nf-line shrink-0 sm:self-center">
            {/* Colours fill in once the sweep has drawn the face. */}
            <AsciiAvatar cols={36} fillAfter={Math.round((OUT + 0.8) * 1000)} />
          </motion.div>

          <motion.div variants={column(OUT + 0.1)} className="min-w-0 whitespace-nowrap">
            <motion.div variants={line} className="nf-line font-bold text-[#7aa2f7]">
              {title}
            </motion.div>
            <motion.div variants={line} aria-hidden="true" className="nf-line text-[#6b7089]">
              {"-".repeat(title.length)}
            </motion.div>
            <dl>
              {facts.map(({ label, value }) => (
                <motion.div key={label} variants={line} className="nf-line flex">
                  <dt className="shrink-0 font-bold text-[#7aa2f7]">{cap(label)}:</dt>
                  <dd className="ml-2">{value}</dd>
                </motion.div>
              ))}
              <motion.div variants={line} className="nf-line flex">
                <dt className="shrink-0 font-bold text-[#7aa2f7]">Status:</dt>
                <dd className="ml-2 flex items-center gap-2 text-[#9ece6a]">
                  <span className="relative flex size-2">
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#9ece6a]"
                      animate={reduce ? undefined : { scale: [1, 2.2], opacity: [0.5, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                    />
                    <span className="relative size-2 rounded-full bg-[#9ece6a]" />
                  </span>
                  available
                </dd>
              </motion.div>
            </dl>
            {/* The 8 ANSI colours, normal then bright, like neofetch prints them. */}
            <motion.div variants={line} aria-hidden="true" className="nf-line mt-2.5 flex">
              {ANSI.map((c) => (
                <span key={c} className="h-3.5 w-6" style={{ background: c }} />
              ))}
            </motion.div>
            <motion.div variants={line} aria-hidden="true" className="nf-line flex">
              {ANSI.map((c) => (
                <span key={c} className="h-3.5 w-6 brightness-125" style={{ background: c }} />
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div variants={after(endDelay)} className="nf-line mt-3">
          <Prompt>
            <Cursor blink={!reduce} />
          </Prompt>
        </motion.div>
      </motion.div>

      {/* Without JS the lines would stay hidden, so show them. */}
      <noscript>
        <style>{`.nf-line{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
      </noscript>
    </div>
  );
}
