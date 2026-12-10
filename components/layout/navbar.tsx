"use client";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useClerk, useUser } from "@clerk/nextjs";
import { useActiveSection, type SectionId } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import Model from "../ui/model";
import ThemeToggle from "../ui/theme-toggle";

const NAV_LINKS: SectionId[] = ["about", "stack", "work"];
const MENU_LINKS: SectionId[] = [...NAV_LINKS, "contact"];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const glassPill = cn(
  "inline-flex items-center rounded-full border border-chip px-3.5 py-2.5 text-[11.5px] text-muted transition-colors hover:border-accent hover:text-accent",
  focusRing,
);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectModal, setProjectModal] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const isAdmin = isLoaded && user?.publicMetadata.role === "admin";

  const active = useActiveSection();

  // A little wider at the top of the page, compact once the page scrolls.
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 40));
  const reduceMotion = useReducedMotion();
  const resize = { duration: reduceMotion ? 0 : 0.45, ease: [0.65, 0, 0.35, 1] as const };

  // Close the phone menu on Escape or a click outside it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -8 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="pointer-events-none fixed inset-x-0 top-4 z-100 flex justify-center px-4 font-jb"
      >
        <div ref={wrapRef} className="pointer-events-auto w-fit max-w-full">
          <motion.nav
            layout
            transition={resize}
            // Exact half of the 54px height: motion keeps it round while resizing (999 turns oval).
            style={{ borderRadius: 27 }}
            aria-label="Main"
            className={cn(
              "glass flex items-center py-1.5 pr-1.5 pl-5",
              compact ? "gap-2 sm:gap-4" : "gap-3 sm:gap-10 sm:pl-7",
            )}
          >
            <motion.div layout="position" transition={resize}>
              <Link
                href="/"
                onClick={closeMenu}
                className={cn("rounded text-[13px] font-bold text-tx", focusRing)}
              >
                fuzail<span className="text-accent">.in</span>
              </Link>
            </motion.div>

            <motion.div layout="position" transition={resize} className="hidden items-center gap-1 sm:flex">
              {NAV_LINKS.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-2.5 text-[12px] transition-colors hover:bg-soft hover:text-accent",
                    active === id ? "text-accent" : "text-muted",
                    focusRing,
                  )}
                >
                  {id}
                </a>
              ))}
            </motion.div>

            <motion.div layout="position" transition={resize} className="flex items-center gap-1 sm:gap-1.5">
              {isAdmin && (
                <div className="hidden items-center gap-1.5 sm:flex">
                  <button type="button" onClick={() => setProjectModal(true)} className={glassPill}>
                    + project
                  </button>
                  <button type="button" onClick={() => signOut()} className={glassPill}>
                    sign out
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={cn(glassPill, "text-tx sm:hidden")}
              >
                {menuOpen ? "close" : "menu"}
              </button>

              <ThemeToggle />

              {!isAdmin && (
                <a
                  href="#contact"
                  className={cn(
                    "rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-ink transition-[translate] duration-200 hover:-translate-y-0.5",
                    focusRing,
                  )}
                >
                  Hire me
                </a>
              )}
            </motion.div>
          </motion.nav>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="glass mt-2.5 min-w-[210px] rounded-[18px] p-2 sm:hidden"
              >
                {MENU_LINKS.map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={closeMenu}
                    aria-current={active === id ? "location" : undefined}
                    className={cn(
                      "flex min-h-[46px] items-center rounded-xl px-4 text-[13px] transition-colors hover:bg-soft hover:text-accent",
                      active === id ? "text-accent" : "text-muted",
                      focusRing,
                    )}
                  >
                    {id}
                  </a>
                ))}

                {isAdmin && (
                  <div className="mt-1.5 flex flex-col border-t border-soft pt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu();
                        setProjectModal(true);
                      }}
                      className={cn(
                        "flex min-h-[46px] items-center rounded-xl px-4 text-[13px] text-muted transition-colors hover:bg-soft hover:text-accent",
                        focusRing,
                      )}
                    >
                      + add project
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu();
                        signOut();
                      }}
                      className={cn(
                        "flex min-h-[46px] items-center rounded-xl px-4 text-[13px] text-muted transition-colors hover:bg-soft hover:text-accent",
                        focusRing,
                      )}
                    >
                      sign out
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {projectModal && (
        <Model onClose={() => setProjectModal(false)} mode="create" />
      )}
    </>
  );
}
