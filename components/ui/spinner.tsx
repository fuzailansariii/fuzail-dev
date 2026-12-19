"use client";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Small spinning ring in the current text colour. Size it with className (e.g. size-4).
export default function Spinner({ className }: { className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      className={cn("inline-block rounded-full border-2 border-current border-t-transparent", className)}
      animate={{ rotate: 360 }}
      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
    />
  );
}
