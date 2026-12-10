"use client";
import { MotionConfig } from "motion/react";

// Every motion animation follows the visitor's "reduce motion" setting.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
