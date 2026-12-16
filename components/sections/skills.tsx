"use client";
import { motion } from "motion/react";
import { CodeXml, Container as ContainerIcon, Database, Monitor, Server } from "lucide-react";
import Container from "../ui/container";
import SectionHeading from "../ui/section-heading";

const STACK = [
  { title: "Frontend", icon: Monitor, items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", icon: Server, items: ["Node.js", "Drizzle ORM", "REST APIs", "Auth"] },
  { title: "Database", icon: Database, items: ["PostgreSQL", "Supabase", "Schema design"] },
  { title: "DevOps", icon: ContainerIcon, items: ["Docker", "GitHub Actions", "Linux", "Vercel"] },
];

const TOOLS = ["Git", "Figma", "VS Code", "Postman"];

// Slides up when scrolled into view. No opacity, so text is readable before JS runs.
const rise = (delay = 0) => ({
  initial: { y: 16 },
  whileInView: { y: 0 },
  viewport: { once: true, margin: "0px 0px -40px 0px" },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
});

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
          {STACK.map(({ title, icon: Icon, items }, i) => (
            <motion.div
              key={title}
              {...rise(0.06 + i * 0.06)}
              className="glass min-w-0 rounded-2xl p-6 transition-[translate,border-color] duration-200 hover:-translate-y-[3px] hover:border-accent"
            >
              <Icon size={20} strokeWidth={1.7} aria-hidden="true" className="mb-4 text-accent" />
              <h3 className="mb-2.5 text-[14.5px] font-bold text-tx">{title}</h3>
              <p className="text-[12.5px] leading-[1.85] text-muted">{items.join(" · ")}</p>
            </motion.div>
          ))}
        </div>

        <motion.p {...rise(0.3)} className="mt-6 text-center text-[12px] text-dim">
          also: {TOOLS.join(" · ")}
        </motion.p>
      </Container>
    </section>
  );
}
