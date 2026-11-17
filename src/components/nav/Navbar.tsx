"use client";

import { useEffect, useState } from "react";
import { HERO_ID } from "@/components/home/anchors";
import { Container } from "@/components/ui/Container";
import { ProfileLinks } from "@/components/ui/ProfileLinks";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { useProjectPhase } from "@/lib/open-project";

/**
 * Top bar, fixed. It stays out of sight while the hero is on screen (the hero has the
 * same links) and slides in once the hero has scrolled away. It starts hidden and is
 * only revealed after the page has loaded and the hero has been measured, so it never
 * flashes in during load.
 */
export function Navbar() {
  const [heroGone, setHeroGone] = useState(false);
  // A project being opened, or open over the home, hides the bar from the click itself
  // (the store knows before the route changes); it may return once the project is closed.
  const phase = useProjectPhase();
  const visible = heroGone && phase === "idle";

  useEffect(() => {
    const hero = document.getElementById(HERO_ID);
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      // Gone from the screen *upwards*: the hero is above the viewport.
      setHeroGone(
        !!entry && !entry.isIntersecting && entry.boundingClientRect.bottom < 0,
      );
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      // Hidden: out of the tab order and the accessibility tree too.
      inert={!visible}
      aria-hidden={!visible}
      className={cn(
        "bg-surface/80 shadow-nav fixed inset-x-0 top-0 z-30 backdrop-blur-md",
        "ease-snappy transition-[translate,opacity] duration-(--duration-slide) motion-reduce:transition-none",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0",
      )}
    >
      <Container
        as="nav"
        aria-label="Main"
        className="flex items-center justify-between gap-6 py-4"
      >
        <a href="#main" className="text-nav-title text-ink-strong whitespace-nowrap">
          {site.brand}
        </a>
        <ProfileLinks linksClassName="hidden lg:flex" />
      </Container>
    </header>
  );
}
