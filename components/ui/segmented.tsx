"use client";
import { useId } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

// A small row of choices where one is picked, e.g. status: Live / Building / Archived.
export default function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedProps<T>) {
  const labelId = useId();

  return (
    <div>
      <p id={labelId} className="mb-1.5 text-[10.5px] tracking-[0.04em] text-dim">
        {label}
      </p>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        className="flex rounded-xl border border-gedge bg-soft p-1"
      >
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o.value)}
              className={cn(
                "relative min-h-9 flex-1 rounded-lg px-2 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent",
                active ? "text-tx" : "text-muted hover:text-tx",
              )}
            >
              {/* One highlight slides to the picked option. */}
              {active && (
                <motion.span
                  layoutId={`${labelId}-pill`}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-lg border border-accent/40 bg-accent/10"
                />
              )}
              <span className="relative">{o.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
