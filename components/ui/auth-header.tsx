"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

// Top of an auth card: avatar pill, then the title and a short line under it.
export default function AuthHeader({ title, subtitle }: { title: string; subtitle: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mb-7 flex flex-col items-center text-center">
      {/* Same pill and load animation as the hero: avatar pops in, then the name slides out. */}
      <Link
        href="/"
        className="glass mb-6 inline-flex items-center rounded-full p-1.5 text-[14px] font-bold text-tx transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <motion.span
          initial={{ scale: 0.6 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
          className="size-9 shrink-0 overflow-hidden rounded-full border border-accent/30"
        >
          <Image
            src="/Avatar.png"
            alt=""
            width={108}
            height={108}
            preload
            className="size-full origin-[50%_8%] scale-[1.35] object-cover"
          />
        </motion.span>
        <motion.span
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "auto", opacity: 1 }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }
          }
          className="auth-pill-info overflow-hidden whitespace-nowrap"
        >
          <span className="block pr-4 pl-2.5">
            fuzail<span className="text-accent">.in</span>
          </span>
        </motion.span>
        {/* Without JS the name would stay hidden, so show it. */}
        <noscript>
          <style>{`.auth-pill-info{width:auto!important;opacity:1!important}`}</style>
        </noscript>
      </Link>
      <h1 className="mb-2 text-[clamp(20px,5.5vw,24px)] leading-tight font-bold tracking-[-0.02em] text-balance text-tx">{title}</h1>
      <p className="max-w-[34ch] text-[13px] leading-relaxed text-pretty text-muted">{subtitle}</p>
    </div>
  );
}
