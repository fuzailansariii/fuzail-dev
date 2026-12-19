"use client";
import type { ComponentType, CSSProperties } from "react";
import { motion, type Variants } from "motion/react";
import { ChevronDown, CodeXml, FolderOpen } from "lucide-react";
import SiClerk from "@icons-pack/react-simple-icons/icons/SiClerk";
import SiDocker from "@icons-pack/react-simple-icons/icons/SiDocker";
import SiDrizzle from "@icons-pack/react-simple-icons/icons/SiDrizzle";
import SiGithubactions from "@icons-pack/react-simple-icons/icons/SiGithubactions";
import SiLinux from "@icons-pack/react-simple-icons/icons/SiLinux";
import SiNextdotjs from "@icons-pack/react-simple-icons/icons/SiNextdotjs";
import SiNodedotjs from "@icons-pack/react-simple-icons/icons/SiNodedotjs";
import SiOpenapiinitiative from "@icons-pack/react-simple-icons/icons/SiOpenapiinitiative";
import SiPostgresql from "@icons-pack/react-simple-icons/icons/SiPostgresql";
import SiReact from "@icons-pack/react-simple-icons/icons/SiReact";
import SiSupabase from "@icons-pack/react-simple-icons/icons/SiSupabase";
import SiTailwindcss from "@icons-pack/react-simple-icons/icons/SiTailwindcss";
import SiTypescript from "@icons-pack/react-simple-icons/icons/SiTypescript";
import SiVercel from "@icons-pack/react-simple-icons/icons/SiVercel";
import Container from "../ui/container";
import SectionHeading from "../ui/section-heading";

type Item = {
  name: string;
  Icon: ComponentType<{ size?: number; title?: string; className?: string; style?: CSSProperties }>;
  // Brand colour. None = black logo, drawn in the text colour so it shows in dark mode.
  color?: string;
};

const STACK: { title: string; items: Item[] }[] = [
  {
    title: "frontend",
    items: [
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "backend",
    items: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Drizzle ORM", Icon: SiDrizzle, color: "#C5F74F" },
      { name: "REST APIs", Icon: SiOpenapiinitiative, color: "#6BA539" },
      { name: "Clerk Auth", Icon: SiClerk, color: "#6C47FF" },
    ],
  },
  {
    title: "database",
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "Supabase", Icon: SiSupabase, color: "#3FCF8E" },
      { name: "Schema design", Icon: SiDrizzle, color: "#C5F74F" },
    ],
  },
  {
    title: "devops",
    items: [
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "GitHub Actions", Icon: SiGithubactions, color: "#2088FF" },
      { name: "Linux", Icon: SiLinux, color: "#FCC624" },
      { name: "Vercel", Icon: SiVercel },
    ],
  },
];

const TOOLS = ["Git", "Figma", "VS Code", "Postman"];

// Slides up when scrolled into view. No opacity, so text is readable before JS runs.
const rise = (delay = 0) => ({
  initial: { y: 16 },
  whileInView: { y: 0 },
  viewport: { once: true, margin: "0px 0px -40px 0px" },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
});

// Each row: tree line draws, then the logo spins in, then the name slides in from a blur.
const row: Variants = { hidden: {}, show: {} };
const branch: Variants = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  show: { opacity: 1, clipPath: "inset(0 0% 0 0)", transition: { duration: 0.3, ease: "easeOut" } },
};
const logo: Variants = {
  hidden: { opacity: 0, scale: 0.4, rotate: -60 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 360, damping: 15, delay: 0.12 },
  },
};
const label: Variants = {
  hidden: { opacity: 0, x: -10, filter: "blur(4px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, delay: 0.22, ease: "easeOut" },
  },
};

export default function Skills() {
  return (
    <section id="stack" className="relative py-[clamp(52px,8vw,76px)]">
      <Container>
        <motion.div {...rise()}>
          <SectionHeading
            icon={<CodeXml size={17} strokeWidth={1.8} aria-hidden="true" />}
            accent="Stack"
            title="& services"
            subtitle="What I reach for, and what I can own end to end"
          />
        </motion.div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {STACK.map(({ title, items }, i) => (
            <motion.div
              key={title}
              {...rise(0.06 + i * 0.06)}
              className="glass min-w-0 rounded-2xl px-5 pb-5 pt-[18px] transition-[translate,border-color] duration-200 hover:-translate-y-[3px] hover:border-accent"
            >
              <div className="mb-3 flex items-center gap-2">
                <ChevronDown size={15} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-dim" />
                <FolderOpen size={18} strokeWidth={1.7} aria-hidden="true" className="shrink-0 text-accent" />
                <h3 className="text-[14px] font-bold text-tx">{title}/</h3>
              </div>

              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                transition={{ staggerChildren: 0.12, delayChildren: 0.25 + i * 0.06 }}
                className="-mx-2 flex flex-col"
              >
                {items.map(({ name, Icon, color }, j) => (
                  <motion.li
                    key={name}
                    variants={row}
                    className="group/row flex items-center whitespace-nowrap rounded-lg px-2 py-1 text-[13.5px] leading-normal text-muted transition-colors duration-200 hover:bg-soft"
                  >
                    <motion.span variants={branch} aria-hidden="true" className="stack-reveal mr-2 text-t4">
                      {j === items.length - 1 ? "└─" : "├─"}
                    </motion.span>
                    {/* Logo tile: soft brand tint so bright colours stay calm. */}
                    <motion.span
                      variants={logo}
                      aria-hidden="true"
                      style={color ? ({ "--brand": color } as CSSProperties) : undefined}
                      className={`stack-reveal mr-3 grid size-7 shrink-0 place-items-center rounded-lg border transition-[scale,rotate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/row:-rotate-8 group-hover/row:scale-115 ${
                        color
                          ? "border-[color-mix(in_oklab,var(--brand)_28%,transparent)] bg-[color-mix(in_oklab,var(--brand)_13%,transparent)]"
                          : "border-gedge bg-soft"
                      }`}
                    >
                      <Icon
                        size={16}
                        title=""
                        // Light mode darkens pale brand colours so they stay visible on white.
                        className={
                          color
                            ? "text-(--brand) in-data-[theme=light]:text-[color-mix(in_oklab,var(--brand)_70%,black)]"
                            : "text-tx"
                        }
                      />
                    </motion.span>
                    <motion.span
                      variants={label}
                      className="stack-reveal transition-[color,translate] duration-200 group-hover/row:translate-x-0.5 group-hover/row:text-tx"
                    >
                      {name}
                    </motion.span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>

        {/* Without JS the rows would stay hidden, so show them. */}
        <noscript>
          <style>{`.stack-reveal{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}`}</style>
        </noscript>

        <motion.p {...rise(0.3)} className="mt-6 text-center text-[12px] text-dim">
          also: {TOOLS.join(" · ")}
        </motion.p>
      </Container>
    </section>
  );
}
