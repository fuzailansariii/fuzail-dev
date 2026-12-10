import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import ScrambleText from "./scramble-text";

interface SectionHeadingProps {
  icon: ReactNode;
  // Pink part after the ">", e.g. "Stack" in "> Stack & services".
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
  return (
    <div className={cn("mb-10 text-center", className)}>
      <span className="glass mb-4.5 inline-flex size-[42px] items-center justify-center rounded-full text-accent">
        {icon}
      </span>
      <h2 className="mb-2.5 text-[clamp(23px,4.4vw,32px)] font-bold tracking-[-0.025em] text-balance text-tx">
        <span className="text-accent">
          &gt; <ScrambleText text={accent} />
        </span>
        {title && <> {title}</>}
      </h2>
      {subtitle && <p className="text-[13px] text-muted">{subtitle}</p>}
    </div>
  );
}
