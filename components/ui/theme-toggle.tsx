"use client";
import { useState, useSyncExternalStore } from "react";
import { animateView } from "motion";
import { motion, useReducedMotion } from "motion/react";
import { MoonIcon, SunIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { applyTheme, type Theme } from "@/lib/theme";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
};

const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export default function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => "dark");
  const next: Theme = theme === "dark" ? "light" : "dark";
  const reduceMotion = useReducedMotion();
  // Only animate the icon after a click, not when a saved theme loads.
  const [clicked, setClicked] = useState(false);
  const iconTransition = {
    duration: clicked && !reduceMotion ? 0.45 : 0,
    ease: [0.65, 0, 0.35, 1] as const,
  };

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    setClicked(true);
    const apply = () => applyTheme(next);

    if (reduceMotion || !document.startViewTransition) return apply();

    // New theme grows as a circle from the button until it covers the screen.
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    animateView(apply, { duration: 0.7, ease: [0.65, 0, 0.35, 1] }).new({
      clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      className={cn(
        "group relative inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-soft hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
    >
      <motion.span
        className="absolute"
        initial={false}
        animate={
          theme === "dark"
            ? { rotate: 0, scale: 1, opacity: 1 }
            : { rotate: 90, scale: 0, opacity: 0 }
        }
        transition={iconTransition}
      >
        <SunIcon className="size-[18px]" aria-hidden="true" />
      </motion.span>
      <motion.span
        className="absolute"
        initial={false}
        animate={
          theme === "light"
            ? { rotate: 0, scale: 1, opacity: 1 }
            : { rotate: -90, scale: 0, opacity: 0 }
        }
        transition={iconTransition}
      >
        <MoonIcon className="size-[18px]" aria-hidden="true" />
      </motion.span>
      {/* Same tooltip as the other navbar icons. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 rounded-[7px] border border-gedge bg-s1 px-2 py-1 text-[10.5px] tracking-[0.04em] whitespace-nowrap text-tx opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {next === "light" ? "Light mode" : "Dark mode"}
      </span>
    </button>
  );
}
