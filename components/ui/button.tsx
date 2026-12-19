import { cn } from "@/lib/utils";
import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

// Main action: glass tint with a brighter border. No backdrop blur: inside the blurred navbar it draws a dark edge.
export const mainGlass =
  "border border-accent/40 bg-accent/10 text-tx hover:border-accent/70 hover:bg-accent/15";

interface ButtonProps {
  title: string;
  icon?: ReactNode;
  variant?: "primary" | "ghost";
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  target?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export default function Button({
  className,
  title,
  icon,
  variant = "primary",
  href,
  type = "button",
  disabled,
  target,
  onClick,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium transition-[translate,background-color,border-color,color] duration-200 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary: mainGlass,
    ghost: "glass text-tx hover:border-accent hover:text-accent",
  };

  const classes = cn(base, variants[variant], className);

  // New tab (files like /resume): plain link, so Next does not prefetch it.
  if (href && target === "_blank") {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {icon}
        {title}
      </a>
    );
  }

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {icon}
        {title}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      onClick={onClick}
    >
      {icon}
      {title}
    </button>
  );
}
