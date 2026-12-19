import type { CSSProperties } from "react";
import type { IconType } from "@icons-pack/react-simple-icons";
import SiClerk from "@icons-pack/react-simple-icons/icons/SiClerk";
import SiDocker from "@icons-pack/react-simple-icons/icons/SiDocker";
import SiDrizzle from "@icons-pack/react-simple-icons/icons/SiDrizzle";
import SiNextdotjs from "@icons-pack/react-simple-icons/icons/SiNextdotjs";
import SiNodedotjs from "@icons-pack/react-simple-icons/icons/SiNodedotjs";
import SiPostgresql from "@icons-pack/react-simple-icons/icons/SiPostgresql";
import SiPrisma from "@icons-pack/react-simple-icons/icons/SiPrisma";
import SiRazorpay from "@icons-pack/react-simple-icons/icons/SiRazorpay";
import SiReact from "@icons-pack/react-simple-icons/icons/SiReact";
import SiShadcnui from "@icons-pack/react-simple-icons/icons/SiShadcnui";
import SiStripe from "@icons-pack/react-simple-icons/icons/SiStripe";
import SiSupabase from "@icons-pack/react-simple-icons/icons/SiSupabase";
import SiTailwindcss from "@icons-pack/react-simple-icons/icons/SiTailwindcss";
import SiTypescript from "@icons-pack/react-simple-icons/icons/SiTypescript";

type Logo = {
  Icon: IconType;
  // Brand colour. None = dark logo, drawn in the text colour.
  color?: string;
};

// Keys are tag names lower-cased with spaces, dots and dashes removed.
const LOGOS: Record<string, Logo> = {
  nextjs: { Icon: SiNextdotjs },
  react: { Icon: SiReact, color: "#61DAFB" },
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  tailwindcss: { Icon: SiTailwindcss, color: "#06B6D4" },
  nodejs: { Icon: SiNodedotjs, color: "#5FA04E" },
  postgresql: { Icon: SiPostgresql, color: "#4169E1" },
  drizzleorm: { Icon: SiDrizzle, color: "#C5F74F" },
  drizzle: { Icon: SiDrizzle, color: "#C5F74F" },
  clerkauth: { Icon: SiClerk, color: "#6C47FF" },
  clerk: { Icon: SiClerk, color: "#6C47FF" },
  razorpay: { Icon: SiRazorpay, color: "#3395FF" },
  prisma: { Icon: SiPrisma },
  "shadcn/ui": { Icon: SiShadcnui },
  supabase: { Icon: SiSupabase, color: "#3FCF8E" },
  supabaseauth: { Icon: SiSupabase, color: "#3FCF8E" },
  stripe: { Icon: SiStripe, color: "#635BFF" },
  docker: { Icon: SiDocker, color: "#2496ED" },
};

const key = (tag: string) => tag.toLowerCase().replace(/[\s.\-]/g, "");

export const hasLogo = (tag: string) => key(tag) in LOGOS;

// Brand logo for a tech tag, or nothing when there is no known logo.
export default function TechLogo({ tag, size = 14, className = "" }: { tag: string; size?: number; className?: string }) {
  const logo = LOGOS[key(tag)];
  if (!logo) return null;
  const { Icon, color } = logo;
  return (
    <Icon
      size={size}
      title=""
      aria-hidden="true"
      style={color ? ({ "--brand": color } as CSSProperties) : undefined}
      // Light mode darkens pale brand colours so they stay visible on white.
      className={`shrink-0 ${
        color ? "text-(--brand) in-data-[theme=light]:text-[color-mix(in_oklab,var(--brand)_70%,black)]" : "text-tx"
      } ${className}`}
    />
  );
}
