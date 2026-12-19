"use client";
import { ArrowUp } from "lucide-react";
import Container from "../ui/container";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "github", href: "https://github.com/fuzailansariii" },
  { label: "x", href: "https://x.com/fuzail_ansarii" },
  { label: "linkedin", href: "https://www.linkedin.com/in/mohdfuzailansari" },
  { label: "resume", href: "/resume" },
];

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Terminal sign-off that closes the "whoami" from About. The call to action lives in Contact.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pb-8 text-[12px]">
      <Container>
        <div className="flex flex-col gap-5 border-t border-gedge pt-8">
          <p className="leading-[1.7] wrap-break-word">
            <span className="font-bold text-tx">guest@portfolio</span>
            <span className="text-t4">:</span>
            <span className="text-accent">~</span>
            <span className="text-t4">$</span> <span className="text-tx">exit</span>
            <br />
            <span className="text-dim">logout. Thanks for stopping by.</span>
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
              {LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("py-1 text-muted transition-colors hover:text-tx", focusRing)}
                >
                  <span className="text-t4">./</span>
                  {label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={cn(
                "group inline-flex items-center gap-1.5 self-start py-1 text-dim transition-colors hover:text-tx sm:self-auto",
                focusRing,
              )}
            >
              cd ~
              <ArrowUp size={13} aria-hidden="true" className="transition-[translate] group-hover:-translate-y-0.5" />
              <span className="sr-only">Back to top</span>
            </button>
          </div>

          <p className="text-[11px] text-dim">© {year} Mohd Fuzail Ansari. Built with Next.js.</p>
        </div>
      </Container>
    </footer>
  );
}
