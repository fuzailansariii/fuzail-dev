"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import { mainGlass } from "../ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { Check, Copy, Mail } from "lucide-react";
import {
  contactSchema,
  type ContactFormData,
} from "@/lib/validation/validation.contact";
import { cn } from "@/lib/utils";
import {
  FileIcon,
  GithubIcon,
  LinkedinIcon,
  XComIcon,
} from "@/components/icons";
import Button from "../ui/button";
import Container from "../ui/container";
import FormInput from "../ui/input";
import SectionHeading from "../ui/section-heading";

const EMAIL = "fuzailansarisecret@gmail.com";

const LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/fuzailansariii",
    icon: GithubIcon,
  },
  { label: "X", href: "https://x.com/fuzail_ansarii", icon: XComIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohdfuzailansari",
    icon: LinkedinIcon,
  },
  { label: "Resume", href: "/resume", icon: FileIcon },
];

// Slides up when scrolled into view. No opacity, so text is readable before JS runs.
const rise = (delay = 0) => ({
  initial: { y: 16 },
  whileInView: { y: 0 },
  viewport: { once: true, margin: "0px 0px -40px 0px" },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
});

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      company: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await axios.post("/api/contact", data);
      toast.success("Message sent. I will get back to you soon.");
      reset();
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.error
        : undefined;
      toast.error(message ?? "Could not send your message. Please try again.");
    }
  };

  // copied: checkmark + "copied" tooltip, together for 2s.
  // pinned: keeps the tooltip open after a click until the pointer leaves.
  const [copied, setCopied] = useState(false);
  const [pinned, setPinned] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      clearTimeout(timer.current);
      setCopied(true);
      setPinned(true);
      timer.current = setTimeout(() => {
        setCopied(false);
        setPinned(false);
      }, 2000);
    } catch {
      toast.error("Could not copy. Select the email and copy it.");
    }
  };

  return (
    <section id="contact" className="relative py-[clamp(56px,8vw,80px)]">
      <Container>
        <motion.div {...rise()} className="text-center">
          <SectionHeading
            icon={<Mail size={17} strokeWidth={1.8} aria-hidden="true" />}
            accent="Contact"
            title="me"
            className="mb-4"
          />
          {/* The call to action, moved here from the footer. */}
          <p className="mb-2 flex items-center justify-center gap-2 text-[11px] text-dim">
            <span className="size-1.5 rounded-full bg-gr" /> available for work
          </p>
          <h3 className="mb-3 text-[clamp(18px,3vw,22px)] font-bold text-tx">
            Have an idea? Let&apos;s build it.
          </h3>
          <p className="mx-auto mb-7 max-w-[52ch] text-[14px] leading-[1.8] text-muted">
            Tell me what you are building and where it is stuck. Open to
            freelance, full-time and side projects. I usually reply within a
            day.
          </p>

          {/* Email box: the address opens the mail app, the icon copies it. */}
          <div className="relative mb-6 inline-flex max-w-full">
            <div
              className={cn(
                "inline-flex max-w-full items-center rounded-full transition-[translate,background-color,border-color] duration-200 hover:-translate-y-0.5",
                mainGlass,
              )}
            >
              <a
                href={`mailto:${EMAIL}`}
                className="min-w-0 py-3.5 pr-2 pl-6 text-[clamp(11.5px,2.6vw,13px)] font-medium break-all underline-offset-4 hover:underline"
              >
                {EMAIL}
              </a>
              <span
                className="group/copy relative mr-1.5 inline-flex shrink-0"
                onPointerLeave={() => setPinned(false)}
                onBlur={() => setPinned(false)}
              >
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? "Email copied" : "Copy email"}
                  className="inline-flex size-9 items-center justify-center rounded-full transition-colors hover:bg-soft"
                >
                  {/* Copy icon and checkmark swap with a soft fade and grow. */}
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={copied ? "check" : "copy"}
                      className="inline-flex"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                    >
                      {copied ? (
                        <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                      ) : (
                        <Copy size={15} strokeWidth={1.8} aria-hidden="true" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </button>
                {/* Tooltip changes with the icon: "copy", then "copied" while the checkmark shows. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 rounded-[7px] border border-gedge bg-s1 px-2 py-1 text-[10.5px] tracking-[0.04em] whitespace-nowrap opacity-0 transition-opacity duration-150 group-hover/copy:opacity-100 group-has-focus-visible/copy:opacity-100",
                    copied ? "text-accent" : "text-tx",
                    pinned && "opacity-100",
                  )}
                >
                  {copied ? "Copied" : "Copy"}
                </span>
              </span>
            </div>

            {/* Screen readers hear "Email copied". */}
            <span aria-live="polite" className="sr-only">
              {copied ? "Email copied" : ""}
            </span>
          </div>

          <ul className="mb-12 flex flex-wrap justify-center gap-2.5">
            {LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label} className="group/link relative">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass inline-flex size-12 items-center justify-center rounded-full text-muted transition-[color,border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <Icon className="size-[22px]" aria-hidden="true" />
                </a>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 rounded-[7px] border border-gedge bg-s1 px-2 py-1 text-[10.5px] tracking-[0.04em] whitespace-nowrap text-tx opacity-0 transition-opacity duration-150 group-hover/link:opacity-100 group-has-focus-visible/link:opacity-100"
                >
                  {label.toLowerCase()}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.form
          {...rise(0.1)}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Contact form"
          className="glass mx-auto flex max-w-[560px] flex-col gap-4 rounded-[18px] p-[clamp(20px,4vw,28px)] text-left"
        >
          <p className="text-center text-[12px] text-dim">
            or send a message here
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormInput
              label="Name"
              autoComplete="name"
              placeholder="Your name"
              error={errors.name?.message}
              {...register("name")}
            />
            <FormInput
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              error={errors.email?.message}
              {...register("email")}
            />
          </div>

          <FormInput
            label="Subject"
            placeholder="Project inquiry, full-time role, or just hi"
            error={errors.subject?.message}
            {...register("subject")}
          />

          <FormInput
            label="Message"
            textarea
            placeholder="Tell me what you are building..."
            error={errors.message?.message}
            {...register("message")}
          />

          {/* Honeypot: hidden from people, bots fill it in. */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] size-px opacity-0"
            {...register("company")}
          />

          <Button
            title={isSubmitting ? "Sending..." : "Send message"}
            type="submit"
            disabled={isSubmitting}
            className="w-full"
          />
        </motion.form>
      </Container>
    </section>
  );
}
