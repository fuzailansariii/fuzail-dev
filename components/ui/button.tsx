import { cn } from "@/lib/utils";
import Link from "next/link";
import { MouseEventHandler } from "react";

interface ButtonProps {
  title: string;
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
    primary: "bg-accent text-ink",
    ghost: "glass text-tx hover:border-accent hover:text-accent",
  };

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        className={classes}
      >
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
      {title}
    </button>
  );
}
