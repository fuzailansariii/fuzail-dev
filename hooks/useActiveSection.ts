"use client";
import { useEffect, useState } from "react";

export const SECTIONS = ["about", "stack", "work", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];

// Returns the section crossing the middle of the screen, and keeps the URL hash in sync.
export function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id as SectionId;
          setActive(id);
          history.replaceState(null, "", `#${id}`);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      if (window.scrollY >= 100) return;
      setActive(null);
      history.replaceState(null, "", "/");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return active;
}
