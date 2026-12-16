import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

// Same width for every section: up to 896px, full width on phones.
export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-4xl px-4 sm:px-6", className)}>
      {children}
    </div>
  );
}
