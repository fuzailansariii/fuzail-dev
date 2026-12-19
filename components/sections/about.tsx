"use client";
import { motion } from "motion/react";
import { User } from "lucide-react";
import Container from "../ui/container";
import SectionHeading from "../ui/section-heading";
import Neofetch from "../ui/neofetch";
import { ABOUT_FACTS } from "@/lib/about";

// Slides up when scrolled into view. No opacity, so text is readable before JS runs.
const rise = (delay = 0) => ({
  initial: { y: 16 },
  whileInView: { y: 0 },
  viewport: { once: true, margin: "0px 0px -40px 0px" },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
});

export default function About() {
  return (
    <section
      id="about"
      className="relative py-[clamp(52px,8vw,76px)]"
    >
      <Container>
        <motion.div {...rise()}>
          <SectionHeading
            icon={<User size={17} strokeWidth={1.8} aria-hidden="true" />}
            accent="About"
            title="me"
            subtitle="Who I am and what I am looking for"
          />
        </motion.div>

        <motion.div
          {...rise(0.08)}
          className="mb-10 space-y-4 text-[13.5px] leading-[1.9] text-muted"
        >
          <p>
            I&apos;m <span className="font-bold text-tx">Fuzail</span>, a full-stack developer
            from India. I build fast, production-ready web apps, from the first schema to the final
            deploy.
          </p>
          <p>
            My core stack is <span className="text-tx">Next.js</span>,{" "}
            <span className="text-tx">TypeScript</span> and{" "}
            <span className="text-tx">PostgreSQL</span>, with Drizzle ORM for the data layer. I
            care about clean APIs, type safety and code that scales without breaking. Right now I
            am going deeper into <span className="text-tx">Docker</span> and{" "}
            <span className="text-tx">CI/CD</span>, and I am looking for full-stack and backend
            roles where I can ship real things to real users.
          </p>
        </motion.div>

        <motion.div {...rise(0.12)}>
          <Neofetch title="fuzail@portfolio" facts={ABOUT_FACTS} />
        </motion.div>
      </Container>
    </section>
  );
}
