import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// One line above an auth form: an error, or a calm note like "New code sent."
export default function AuthAlert({
  children,
  tone = "error",
}: {
  children: ReactNode;
  tone?: "error" | "info";
}) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "mb-4 rounded-xl border px-3.5 py-2.5 text-[12px] leading-relaxed",
        tone === "error"
          ? "border-red-500/25 bg-red-500/5 text-red-500"
          : "border-gedge bg-soft text-muted",
      )}
    >
      {children}
    </p>
  );
}
