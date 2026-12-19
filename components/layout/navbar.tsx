"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  BurgerMenuThreeIcon,
  LogOutRightIcon,
  MultipleCrossCancelIcon,
  PlusIcon,
  UploadUpIcon,
} from "@/components/icons";
import { useResumeUpload } from "@/hooks/useResumeUpload";
import { useActiveSection, type SectionId } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import Model from "../ui/model";
import ThemeToggle from "../ui/theme-toggle";
import Spinner from "../ui/spinner";
import { mainGlass } from "../ui/button";

const NAV_LINKS: SectionId[] = ["about", "stack", "work"];
const MENU_LINKS: SectionId[] = [...NAV_LINKS, "contact"];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const ease = [0.65, 0, 0.35, 1] as const;

const menuRow = cn(
  "flex min-h-[46px] items-center gap-2.5 rounded-xl px-4 text-[13px] transition-colors hover:bg-soft hover:text-accent",
  focusRing,
);

// Panel slides down, then its rows come in one after another.
const panelVariants = {
  closed: { opacity: 0, y: -8, transition: { duration: 0.15, ease: "easeIn" as const } },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease, staggerChildren: 0.04, delayChildren: 0.05 },
  },
};
const rowVariants = {
  closed: { opacity: 0, x: -8 },
  open: { opacity: 1, x: 0, transition: { duration: 0.2, ease: "easeOut" as const } },
};

// Icon-only navbar button with a small tooltip below it (same look as the contact copy tooltip).
function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "group relative inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-soft hover:text-accent disabled:pointer-events-none disabled:text-accent",
        focusRing,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 rounded-[7px] border border-gedge bg-s1 px-2 py-1 text-[10.5px] tracking-[0.04em] whitespace-nowrap text-tx opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {label}
      </span>
    </button>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectModal, setProjectModal] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const isAdmin = isLoaded && user?.publicMetadata.role === "admin";
  const resumeUpload = useResumeUpload();

  const active = useActiveSection();

  // A little wider at the top of the page, compact once the page scrolls.
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 40));
  const reduceMotion = useReducedMotion();
  const resize = { duration: reduceMotion ? 0 : 0.45, ease };
  const iconSwap = { duration: reduceMotion ? 0 : 0.35, ease };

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
        <div ref={wrapRef} className="pointer-events-auto w-full sm:w-fit">
          <motion.nav
            layout
            transition={resize}
            // Exact half of the 54px height: motion keeps it round while resizing (999 turns oval).
            style={{ borderRadius: 27 }}
            aria-label="Main"
            className={cn(
              "glass flex items-center justify-between py-1.5 pr-1.5 pl-5 sm:justify-start",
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
                <div className="hidden items-center gap-1 sm:flex">
                  <IconButton label="Add project" onClick={() => setProjectModal(true)}>
                    <PlusIcon className="size-[18px]" aria-hidden="true" />
                  </IconButton>
                  <IconButton
                    label={resumeUpload.uploading ? "Uploading..." : "Update resume"}
                    onClick={resumeUpload.pick}
                    disabled={resumeUpload.uploading}
                  >
                    {resumeUpload.uploading ? (
                      <Spinner className="size-4" />
                    ) : (
                      <UploadUpIcon className="size-[18px]" aria-hidden="true" />
                    )}
                  </IconButton>
                  <IconButton label="Sign out" onClick={() => signOut()}>
                    <LogOutRightIcon className="size-[18px]" aria-hidden="true" />
                  </IconButton>
                </div>
              )}

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className={cn(
                  "relative inline-flex size-10 items-center justify-center rounded-full text-tx transition-colors hover:bg-soft hover:text-accent sm:hidden",
                  focusRing,
                )}
              >
                <motion.span
                  className="absolute"
                  initial={false}
                  animate={menuOpen ? { rotate: 90, scale: 0, opacity: 0 } : { rotate: 0, scale: 1, opacity: 1 }}
                  transition={iconSwap}
                >
                  <BurgerMenuThreeIcon className="size-[18px]" aria-hidden="true" />
                </motion.span>
                <motion.span
                  className="absolute"
                  initial={false}
                  animate={menuOpen ? { rotate: 0, scale: 1, opacity: 1 } : { rotate: -90, scale: 0, opacity: 0 }}
                  transition={iconSwap}
                >
                  <MultipleCrossCancelIcon className="size-[18px]" aria-hidden="true" />
                </motion.span>
              </button>

              {!isAdmin && (
                <a
                  href="#contact"
                  className={cn(
                    "hidden rounded-full px-5 py-2.5 text-xs font-medium transition-[translate,background-color,border-color] duration-200 hover:-translate-y-0.5 sm:inline-flex",
                    mainGlass,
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
                variants={panelVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="glass mt-2.5 flex flex-col rounded-[22px] p-2 sm:hidden"
              >
                {MENU_LINKS.map((id) => (
                  <motion.a
                    key={id}
                    variants={rowVariants}
                    href={`#${id}`}
                    onClick={closeMenu}
                    aria-current={active === id ? "location" : undefined}
                    className={cn(menuRow, active === id ? "text-accent" : "text-muted")}
                  >
                    {id}
                    {active === id && (
                      <span aria-hidden="true" className="ml-auto size-1.5 rounded-full bg-accent" />
                    )}
                  </motion.a>
                ))}

                {!isAdmin && (
                  <motion.a
                    variants={rowVariants}
                    href="#contact"
                    onClick={closeMenu}
                    className={cn(
                      "mt-1.5 flex min-h-[46px] items-center justify-center rounded-full text-[13px] font-medium transition-colors",
                      mainGlass,
                      focusRing,
                    )}
                  >
                    Hire me
                  </motion.a>
                )}

                {isAdmin && (
                  <motion.div
                    variants={rowVariants}
                    className="mt-1.5 flex flex-col border-t border-soft pt-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu();
                        setProjectModal(true);
                      }}
                      className={cn(menuRow, "text-muted")}
                    >
                      <PlusIcon className="size-4" aria-hidden="true" />
                      add project
                    </button>
                    <button
                      type="button"
                      disabled={resumeUpload.uploading}
                      onClick={() => {
                        closeMenu();
                        resumeUpload.pick();
                      }}
                      className={cn(menuRow, "text-muted disabled:opacity-50")}
                    >
                      {resumeUpload.uploading ? (
                        <Spinner className="size-3.5" />
                      ) : (
                        <UploadUpIcon className="size-4" aria-hidden="true" />
                      )}
                      {resumeUpload.uploading ? "uploading..." : "update resume"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu();
                        signOut();
                      }}
                      className={cn(menuRow, "text-muted")}
                    >
                      <LogOutRightIcon className="size-4" aria-hidden="true" />
                      sign out
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {isAdmin && <input {...resumeUpload.inputProps} />}
      </motion.header>

      {projectModal && (
        <Model
          mode="create"
          onClose={() => setProjectModal(false)}
          onSuccess={() => router.refresh()}
        />
      )}
    </>
  );
}
