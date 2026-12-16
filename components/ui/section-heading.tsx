"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import ScrambleText, { writeDuration } from "./scramble-text";

interface SectionHeadingProps {
  icon: ReactNode;
  // Accent part after the ">", e.g. "Stack" in "> Stack & services".
  accent: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  icon,
  accent,
  title,
  subtitle,
  className,
}: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();
  const inView = { once: true, margin: "0px 0px -40px 0px" };

  return (
    <div className={cn("mb-10 text-center", className)}>
      {/* Same pill as the hero: the icon pops in, then the heading and subtitle slide out. */}
      <div className="glass inline-flex max-w-full items-center rounded-full p-2 text-left">
        <motion.span
          initial={{ scale: 0.6 }}
          whileInView={{ scale: 1 }}
          viewport={inView}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-soft text-accent [&_svg]:size-5"
        >
          {icon}
        </motion.span>
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "auto", opacity: 1 }}
          viewport={inView}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }
          }
          className="section-pill-info overflow-hidden whitespace-nowrap"
        >
          {/* Fixed width inside, so text does not reflow while the pill opens. Phones wrap the subtitle. */}
          <div className="flex w-max max-w-[calc(100vw-104px)] flex-col gap-1 py-1 pr-5 pl-6">
            <h2 className="text-[clamp(17px,3.6vw,22px)] leading-[1.15] font-bold tracking-[-0.02em] text-tx">
              <span className="text-accent">
                &gt; <ScrambleText text={accent} delay={0.6} />
              </span>
              {/* The rest writes right after the accent word, so the heading reads in order. */}
              {title && (
                <>
                  {" "}
                  <ScrambleText text={title} delay={0.6 + writeDuration(accent)} />
                </>
              )}
            </h2>
            {subtitle && (
              <p className="text-[12px] leading-tight whitespace-normal text-dim sm:text-[12.5px]">
                {subtitle}
              </p>
            )}
          </div>
        </motion.div>
        {/* Without JS the heading would stay hidden, so show it. */}
        <noscript>
          <style>{`.section-pill-info{width:auto!important;opacity:1!important}`}</style>
        </noscript>
      </div>
    </div>
  );
}
