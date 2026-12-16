"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { FileIcon } from "@/components/icons";
import Button from "../ui/button";
import Container from "../ui/container";
import LiveClock from "../ui/live-clock";
import ScrambleText, { writeDuration } from "../ui/scramble-text";

// Slides up on load. No opacity, so the server HTML is readable before JS runs.
const rise = (delay: number) => ({
  initial: { y: 16 },
  animate: { y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
});

const LINE_1 = "Turning ideas into";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative pt-[clamp(120px,16vw,150px)] pb-[clamp(52px,8vw,76px)] text-center">
      <Container className="flex flex-col items-center">
        <motion.div
          {...rise(0)}
          className="glass mb-6 inline-flex items-center rounded-full p-1.5 text-left"
        >
          <motion.span
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
            className="size-9 shrink-0 overflow-hidden rounded-full border border-accent/30"
          >
            {/* Zoomed toward the top so the whole head fits the small circle. */}
            <Image
              src="/Avatar.png"
              alt=""
              width={108}
              height={108}
              preload
              className="size-full origin-[50%_8%] scale-[1.35] object-cover"
            />
          </motion.span>

          {/* Starts at width 0, then opens so the avatar slides left and the info appears. */}
          <motion.span
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }
            }
            className="hero-pill-info overflow-hidden whitespace-nowrap"
          >
            <span className="flex items-center gap-2.5 pr-2.5 pl-2.5 sm:gap-3">
              <span className="flex flex-col">
                <span className="text-[12px] leading-tight font-bold text-tx sm:text-[13px]">
                  Mohd Fuzail Ansari
                </span>
                <span className="text-[11px] leading-tight text-dim">
                  full-stack developer
                </span>
              </span>
              <span aria-hidden="true" className="h-6.5 w-px bg-chip" />
              <span className="inline-flex items-center gap-2 text-[11.5px] text-muted">
                <motion.span
                  aria-hidden="true"
                  className="size-[7px] rounded-full bg-gr"
                  animate={reduceMotion ? undefined : { opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                available
              </span>
            </span>
          </motion.span>
          {/* Without JS the info would stay hidden, so show it. */}
          <noscript>
            <style>{`.hero-pill-info{width:auto!important;opacity:1!important}`}</style>
          </noscript>
        </motion.div>

        <motion.h1
          {...rise(0.2)}
          className="mb-3 text-[clamp(28px,6.6vw,46px)] leading-[1.18] font-bold tracking-[-0.03em] text-balance text-tx"
        >
          {/* Line 2 starts writing once line 1 is done. */}
          <ScrambleText text={LINE_1} trigger="mount" delay={0.3} />
          <br />
          <ScrambleText
            text="products people pay for"
            trigger="mount"
            delay={0.3 + writeDuration(LINE_1)}
            className="text-accent"
          />
        </motion.h1>

        <motion.p
          {...rise(0.28)}
          className="mb-8 max-w-[52ch] text-[clamp(13px,1.5vw,14.5px)] leading-[1.8] text-muted"
        >
          I build alone, from schema to deploy. Two of my apps take live
          payments today.
        </motion.p>

        <motion.div
          {...rise(0.36)}
          className="mb-9 flex flex-wrap justify-center gap-3"
        >
          <Button
            title="Resume"
            variant="primary"
            href="/Fuzail-Ansari.pdf"
            target="_blank"
            icon={<FileIcon className="size-4" aria-hidden="true" />}
            className="shadow-[0_4px_16px_-8px_color-mix(in_oklab,var(--color-accent)_40%,transparent)] transition-[translate,box-shadow,background-color,border-color] hover:shadow-[0_6px_20px_-8px_color-mix(in_oklab,var(--color-accent)_55%,transparent)]"
          />
          <Button title="View my work" variant="ghost" href="#work" />
        </motion.div>

        <motion.p {...rise(0.44)} className="mb-2 text-[13px] text-muted">
          From <span className="text-tx">India</span>. For the{" "}
          <span className="text-tx">world</span>.
        </motion.p>
        <motion.p {...rise(0.48)} className="text-[12.5px] text-dim">
          Local time <LiveClock className="tabular-nums" />
        </motion.p>
      </Container>
    </section>
  );
}
