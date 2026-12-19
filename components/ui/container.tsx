import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

// Same width for every section: up to 768px, full width on phones.
export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-3xl px-7 sm:px-12", className)}>
      {children}
    </div>
  );
}
